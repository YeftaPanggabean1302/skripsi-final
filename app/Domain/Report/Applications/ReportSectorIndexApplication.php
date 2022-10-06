<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Models\Bast;
use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use App\Domain\Transaction\Models\Pks;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ReportSectorIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name'
    ];
    
    const STATUS_SECTOR = [
        'FSA' => 0, 
        'SURVEY' => 0,
        'ASSESSMENT' => 0,
        'MEMO' => 0,
        'FPKK' => 0,
        'PKS' => 0,
        'BAST' => 0,
        'SPM' => 0
    ];

    public function __construct(
        public Sector $sector, 
        public Proposal $proposal,
        public ProposalDistributionMemo $proposalDistributionMemos,
        public Fpkk $fpkk,
        public Pks $pks,
        public Bast $bast,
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
        $sectorData = [];

        foreach ($data as &$sector) {
            $sector['status'] = self::STATUS_SECTOR;
            foreach ($sector['proposals'] as $proposal) {
                if ($proposal['phase'] != 'DONE')
                    $sector['status'][$proposal['phase']]++;

                $sector['status']['MEMO'] += count($proposal['proposal_memo']);

                $sector['status']['FPKK'] += $proposal['fpkk'] ? 1 : 0;

                $sector['status']['PKS'] += count($proposal['pks']);

                $sector['status']['BAST'] += $proposal['bast'] ? count($proposal['bast']) : 0;
            }
            array_push($sectorData,
                [
                    'name' => $sector['name'],
                    'FSA' => $sector['status']['FSA'], 
                    'SURVEY' => $sector['status']['SURVEY'],
                    'ASSESSMENT' => $sector['status']['ASSESSMENT'],
                    'MEMO' => $sector['status']['MEMO'],
                    'FPKK' => $sector['status']['FPKK'],
                    'PKS' => $sector['status']['PKS'],
                    'BAST' => $sector['status']['BAST'],
                    'SPM' => $sector['status']['SPM'],
                ]
            );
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
        $periode_to = getValueOrDefault($request->to, [], 2100);
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->sector
            ->has('proposals')
            ->with('proposals.fpkk', 'proposals.pks', 'proposals.proposalMemo', 'proposals.bast', 'proposals.proposalMemo.distributionMemo')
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
            ->when($request->from, function ($query, $from) use ($periode_to) {
                return $query->whenBetween('year', [$from, $periode_to]);
            })
            ->when($request->subPeriode, function ($query, $subPeriode) {

            })
            ->orderBy($sort, $order)
            ->get()
            ->toArray();

        // dd($queryData);
        return Paginator::paginateArray($this->statistic($queryData), $request->page, $request->per_page);
    }
}
