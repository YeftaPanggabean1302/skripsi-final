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

        // TODO: Memperbaiki logic untuk tiap tahapan memo
        foreach ($data as &$sector) {
            $sector['status'] = self::STATUS_SECTOR_BUDGET;
            foreach ($sector['proposal'] as $proposal) {
                if ($proposal['sector_id'] == $sector['id']) {
                    $tahap = 1;
                    foreach ($proposalDistributionMemos as $propMemo) {
                        if ($propMemo['proposal_id'] == $proposal['id'] && $tahap <= 3) {
                            $sector['status']["batch_{$tahap}"]['realization'] = (int)$propMemo['budget_realization'];
                            
                            foreach ($distributionMemo as $memo) 
                                if ($propMemo['distribution_memo_id'] == $memo['id'])
                                    $sector['status']["batch_{$tahap}"]['commitment'] = (int)$memo['commitment'];

                            $tahap++;
                        }
                    }
                }
            }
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
            ->with('proposal')
            ->select(['id', 'name', 'description', 'year', 'budget_amount'])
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
