<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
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

    public function __construct(
        public Sector $sector, 
        public ProposalDistributionMemo $proposalDistributionMemos,
    )
    {
    }

    /**
     * Menghitung semua data berdasarkan sector
     *
     * @param array $data
     * @return array
     */
    public function statistic(array $data): array 
    {
        $total = [
            'commitment_batch_1' => 0,
            'commitment_percentage_batch_1' => 0,
            'realization_batch_1' => 0,
            'realization_percentage_batch_1' => 0,
            'commitment_batch_2' => 0,
            'commitment_percentage_batch_2' => 0,
            'realization_batch_2' => 0,
            'realization_percentage_batch_2' => 0,
            'commitment_batch_3' => 0,
            'commitment_percentage_batch_3' => 0,
            'realization_batch_3' => 0,
            'realization_percentage_batch_3' => 0,
            'commitment_total' => 0,
            'commitment_total_percentage' => 0,
            'realization_total' => 0,
            'realization_total_percentage' => 0,
        ];
        $sectorData = [
            'sectors' => [],
        ];

        foreach ($data as &$sector) {
            $sector['status'] = self::STATUS_SECTOR_BUDGET;
            foreach ($sector['proposals'] as $proposal) {
                $tahap = 1;
                foreach ($proposal['proposal_memo'] as $propMemo) {
                    if ($tahap <= 3) {
                        $sector['status']["batch_{$tahap}"]['realization'] = (int)$propMemo['budget_realization'];
                        $total["realization_batch_{$tahap}"] += (int)$propMemo['budget_realization'];
                        $total['realization_total'] += (int)$propMemo['budget_realization'];
                        
                        $sector['status']["batch_{$tahap}"]['commitment'] = (int)$propMemo['distribution_memo']['commitment'] ?? 0;
                        $total["commitment_batch_{$tahap}"] += (int)$propMemo['distribution_memo']['commitment'] ?? 0;
                        $total['commitment_total'] += (int)$propMemo['distribution_memo']['commitment'] ?? 0;
                    }
                    $tahap++;
                }
            }
            
            array_push($sectorData['sectors'],
                [
                    'id' => $sector['id'],
                    'name' => $sector['name'],
                    'batch_1' => $sector['status']['batch_1'],
                    'batch_2' => $sector['status']['batch_2'],
                    'batch_3' => $sector['status']['batch_3']
                ]
            );
        }
        foreach ($sectorData['sectors'] as &$sector) {
            $total['commitment_percentage_batch_1'] += $sector['batch_1']['commitment'] / ($total['commitment_batch_1'] == 0 ? 1 : $total['commitment_batch_1']) * 100;
            $total['realization_percentage_batch_1'] += $sector['batch_1']['realization'] / ($total['realization_batch_1'] == 0 ? 1 : $total['realization_batch_1']) * 100;
            $total['commitment_percentage_batch_2'] += $sector['batch_2']['commitment'] / ($total['commitment_batch_2'] == 0 ? 1 : $total['commitment_batch_2']) * 100;
            $total['realization_percentage_batch_2'] += $sector['batch_2']['realization'] / ($total['realization_batch_2'] == 0 ? 1 : $total['realization_batch_2']) * 100;
            $total['commitment_percentage_batch_3'] += $sector['batch_3']['commitment'] / ($total['commitment_batch_3'] == 0 ? 1 : $total['commitment_batch_3']) * 100;
            $total['realization_percentage_batch_3'] += $sector['batch_3']['realization'] / ($total['realization_batch_3'] == 0 ? 1 : $total['realization_batch_3']) * 100;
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
                return $query->whereHas('proposals', function ($query) use ($year) {
                    $query->whereHas('proposalMemo', function ($query) use ($year) {
                        $query->whereHas('distributionMemo', function ($query) use ($year) {
                            return $query->where('year', $year);
                        });
                    });
                });
            })
            ->orderBy($sort, $order)
            ->get()
            ->toArray();

        return Paginator::paginateArray($this->statistic($queryData), $request->page, $request->per_page);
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
            $this->proposalDistributionMemo
                ->has('distributionMemo')
                ->with(['distributionMemo' => function ($query) {
                    $query->pluck('year');
                }])
                ->get()
                ->pluck('distributionMemo.year')
                ->sort()
                ->values()
                ->toArray()
        );
    }
}
