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
    public function statistic(array $data) {
        $sectorData = [];
        $proposalDistributionMemosIds = array_map('current', $this->proposalDistributionMemos->select('proposal_id')->get()->toArray());
        $fpkkIds = array_map('current', $this->fpkk->select('proposal_id')->get()->toArray());
        $pksIds = array_map('current', $this->pks->select('proposal_id')->get()->toArray());
        $bastIds = array_map('current', $this->bast->select('proposal_id')->get()->toArray());

        foreach ($data as $sector) {
            $sector['status'] = self::STATUS_SECTOR;
            foreach ($sector['proposal'] as $proposal) {
                if ($proposal['sector_id'] == $sector['id']) {
                    if ($proposal['phase'] != 'DONE')
                        $sector['status'][$proposal['phase']] = $sector['status'][$proposal['phase']] + 1;
                    
                    if (in_array($proposal['id'], $proposalDistributionMemosIds))
                        $sector['status']['MEMO'] = $sector['status']['MEMO'] + array_count_values($proposalDistributionMemosIds)[$proposal['id']];
                    
                    if (in_array($proposal['id'], $fpkkIds))
                        $sector['status']['FPKK'] = $sector['status']['FPKK'] + array_count_values($fpkkIds)[$proposal['id']];

                    if (in_array($proposal['id'], $pksIds))
                        $sector['status']['PKS'] = $sector['status']['PKS'] + array_count_values($pksIds)[$proposal['id']];

                    if (in_array($proposal['id'], $bastIds))
                        $sector['status']['BAST'] = $sector['status']['BAST'] + array_count_values($bastIds)[$proposal['id']];
                }
            }
            array_push($sectorData, $sector);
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
            ->has('proposal')
            ->with('proposal')
            ->when($request->search, function($query, $search) {
                return $query
                    ->where('sectors.name', 'like', "%{$search}%");
            })
            ->when($request->year, function ($query, $year) {
                return $query->where('year', $year);
            })
            ->when($request->from, function ($query, $from) use ($periode_to) {
                return $query->whenBetween('year', [$from, $periode_to]);
            })
            ->when($request->subPeriode, function ($query, $subPeriode) {

            })
            ->orderBy($sort, $order)
            ->get()
            ->toArray();
        // $queryData = $this->sector
        //     ->select([
        //         'sectors.*',
        //         'proposals.title as proposals',
        //         'fpkks.fpkk_number as fpkks',
        //         'pks.pks_number as pks',
        //         'basts.bast_number as basts'
        //     ])
        //     ->leftJoin('proposals', 'sectors.id', '=', 'proposals.sector_id')
        //     ->leftJoin('fpkks', 'proposals.id', '=', 'fpkks.proposal_id')
        //     ->leftJoin('pks', 'proposals.id', '=', 'pks.proposal_id')
        //     ->leftJoin('basts', 'proposals.id', '=', 'basts.proposal_id')
        //     ->when($request->search, function($query, $search) {
        //         return $query
        //             ->where('sectors.name', 'like', "%{$search}%");
        //     })
        //     ->when($request->year, function ($query, $year) {
        //         return $query->where('year', $year);
        //     })
        //     ->when($request->from, function ($query, $from) use ($periode_to) {
        //         return $query->whenBetween('year', [$from, $periode_to]);
        //     })
        //     ->when($request->subPeriode, function ($query, $subPeriode) {

        //     })
        //     ->orderBy($sort, $order);

        // return Paginator::paginate($queryData, $request->page, $request->per_page);
        return Paginator::paginateArray($this->statistic($queryData), $request->page, $request->per_page);
    }
}
