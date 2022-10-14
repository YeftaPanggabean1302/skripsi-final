<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ReportSectorIndexBudgetApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name'
    ];
    
    const STATUS_SECTOR_BUDGET = [
        'batch_1' => [
            'commitment' => 0,
            'realization' => 0,
        ],
        'batch_2' => [
            'commitment' => 0,
            'realization' => 0,
        ],
        'batch_3' => [
            'commitment' => 0,
            'realization' => 0,
        ]
    ];

    const TOTAL_BUDGET = [
        'name' => '',
        'commitment' => 0,
        'commitment_percentage' => 0,
        'realization' => 0,
        'realization_percentage' => 0,
    ];

    public function __construct(
        private Sector $sector, 
        private DistributionMemo $distributionMemo,
    )
    {
    }

    /**
     * Menghitung Total Budget per tahap berdasarkan sector
     *
     * @param array $data
     * @return array
     */
    public function totalBudgetStatistic(array $data): array 
    {
        $total = [
            'total_per_sector' => [], 
            'commitment_total' => $data['total']['commitment_total'],
            'realization_total' => $data['total']['realization_total'],
            'commitment_total_percentage' => $data['total']['commitment_total'] > 0 ? 100 : 0,
            'realization_total_percentage' => $data['total']['realization_total'] > 0 ? 100 : 0,
        ];

        for ($i = 0; $i < 3; $i++) {
            $data['total'][$i]['commitment_percentage'] += $data['total'][$i]['commitment'] / ($data['total']['commitment_total'] == 0 ? 1 : $data['total']['commitment_total']) * 100;
            $data['total'][$i]['realization_percentage'] += $data['total'][$i]['realization'] / ($data['total']['realization_total'] == 0 ? 1 : $data['total']['realization_total']) * 100;
            
            array_push($total['total_per_sector'], $data['total'][$i]);
        }

        return $total;
    }

    /**
     * Menghitung semua data berdasarkan sector
     *
     * @param Paginator $data
     * @return array
     */
    public function statistic(Paginator $data): array 
    {
        $total = [
            self::TOTAL_BUDGET, 
            self::TOTAL_BUDGET, 
            self::TOTAL_BUDGET, 
            'commitment_total' => 0,
            'realization_total' => 0
        ];
        
        $total[0]['name'] = 'Tahap 1';
        $total[1]['name'] = 'Tahap 2';
        $total[2]['name'] = 'Tahap 3';

        $sectorData = ['sectors' => []];

        foreach ($data->items as $sector) {

            $sector = is_array($sector) ? $sector : $sector->toArray();
            $sector = array_merge($sector, self::STATUS_SECTOR_BUDGET);

            foreach ($sector['proposals'] as $proposal) {
                $tahap = 1;
                foreach ($proposal['proposal_memo'] as $propMemo) {
                    if ($tahap <= 3) {
                        $sector["batch_{$tahap}"]['realization'] = (int)$propMemo['budget_realization'] ?? 0;
                        $total[$tahap-1]["realization"] += (int)$propMemo['budget_realization'] ?? 0;
                        $total['realization_total'] += (int)$propMemo['budget_realization'] ?? 0;
                        
                        $sector["batch_{$tahap}"]['commitment'] = (int)$propMemo['distribution_memo']['commitment'] ?? 0;
                        $total[$tahap-1]["commitment"] += (int)$propMemo['distribution_memo']['commitment'] ?? 0;
                        $total['commitment_total'] += (int)$propMemo['distribution_memo']['commitment'] ?? 0;
                    }
                    $tahap++;
                }
            }
            
            unset($sector['proposals'], $sector['description'], $sector['budget_amount'], $sector['year']);
            array_push($sectorData['sectors'], $sector);
        }
        $sectorData['total'] = $total;

        return $sectorData;
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->sector
            ->with('proposals.proposalMemo', 'proposals.proposalMemo.distributionMemo')
            ->select(['id', 'name', 'description', 'year', 'budget_amount'])
            ->when($request->search, function($query, $search) {
                return $query
                    ->where('sectors.name', 'like', "%{$search}%");
            })
            ->when($request->year, function ($query, $year) {
                return $query->whereHas('proposals.proposalMemo.distributionMemo', function ($query) use ($year) {
                    return $query->where('year', $year);
                });
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Fungsi ini untuk mengirim data tahun berdasarkan data yang tersedia
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function yearOptions(): array
    {
        return convertToSelectOptions(
            $this->distributionMemo
                ->has('proposalMemo')
                ->with('proposalMemo')
                ->distinct()
                ->select('year')
                ->get()
                ->pluck('year')
                ->sort()
                ->values()
                ->toArray()
        );
    }
}
