<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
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
        public Proposal $proposal,
        public ProposalDistributionMemo $proposalDistributionMemos,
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
    public function statistic(array $data) {
        $proposalDistributionMemos = $this->proposalDistributionMemos->get()->toArray();
        $distributionMemo = $this->distributionMemo->get()->toArray();
        
        $total = [
            'allocation' => 0,
            'commitment' => 0,
            'realization' => 0,
        ];

        foreach ($data as &$sector) {
            $sector['status'] = self::STATUS_SECTOR_RECAP;
            foreach ($sector['proposal'] as $proposal) {
                if ($proposal['sector_id'] == $sector['id']) {
                    $sector['status']['allocation'] += $proposal['proposed_budget'];
                    
                    foreach ($proposalDistributionMemos as $propMemo) {
                        if ($propMemo['proposal_id'] == $proposal['id']) 
                            $sector['status']['realization'] += $propMemo['budget_realization'];
                        
                        foreach ($distributionMemo as $memo) {
                            if ($propMemo['distribution_memo_id'] == $memo['id'])
                                $sector['status']['commitment'] += $memo['commitment'];
                        }
                    }
                }
            }
            $total['allocation'] += $sector['status']['allocation'];
            $total['realization'] += $sector['status']['realization'];
            $total['commitment'] += $sector['status']['commitment'];
        }
        foreach ($data as &$sector) {
            $sector['status']['allocation_percentage'] += $sector['status']['allocation'] / ($total['allocation'] == 0 ? 1 : $total['allocation']) * 100;
            $sector['status']['realization_percentage'] += $sector['status']['realization'] / ($total['realization'] == 0 ? 1 : $total['realization']) * 100;
            $sector['status']['commitment_percentage'] += $sector['status']['commitment'] / ($total['commitment'] == 0 ? 1 : $total['commitment']) * 100;
        }

        return $data;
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
            ->has('proposal')
            ->with('proposal')
            ->when($request->search, function($query, $search) {
                return $query
                    ->where('sectors.name', 'like', "%{$search}%");
            })
            ->when($request->year, function ($query, $year) {
                return $query->where('year', $year);
            })
            ->orderBy($sort, $order)
            ->get()
            ->toArray();

        return Paginator::paginateArray($this->statistic($queryData), $request->page, $request->per_page);
    }
}
