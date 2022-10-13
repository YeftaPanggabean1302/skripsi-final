<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ReportSectorIndexRecapApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name'
    ];
    
    const STATUS_SECTOR_RECAP = [
        'allocation' => 0,
        'allocation_percentage' => 0,
        'commitment' => 0,
        'commitment_percentage' => 0,
        'realization' => 0,
        'realization_percentage' => 0,
    ];

    public function __construct(
        public Sector $sector, 
        public DistributionMemo $distributionMemo,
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
            'allocation' => 0,
            'commitment' => 0,
            'realization' => 0,
        ];
        $sectorData = [];

        foreach ($data as &$sector) {
            $sector = array_merge($sector, self::STATUS_SECTOR_RECAP);

            foreach ($sector['proposals'] as $proposal) {
                $sector['allocation'] += $proposal['proposed_budget'] ?? 0;

                foreach ($proposal['proposal_memo'] as $propMemo) {
                    $sector['realization'] += $propMemo['budget_realization'] ?? 0;
                    
                    $sector['commitment'] += $propMemo['distribution_memo']['commitment'] ?? 0;
                }
            }
            $total['allocation'] += $sector['allocation'] ?? 0;
            $total['realization'] += $sector['realization'] ?? 0;
            $total['commitment'] += $sector['commitment'] ?? 0;
            
            unset($sector['proposals']);
            array_push($sectorData, $sector);
        }
        foreach ($sectorData as &$sector) {
            $sector['allocation_percentage'] += $sector['allocation'] / ($total['allocation'] == 0 ? 1 : $total['allocation']) * 100;
            $sector['realization_percentage'] += $sector['realization'] / ($total['realization'] == 0 ? 1 : $total['realization']) * 100;
            $sector['commitment_percentage'] += $sector['commitment'] / ($total['commitment'] == 0 ? 1 : $total['commitment']) * 100;
        }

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
            ->has('proposals')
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
