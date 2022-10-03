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
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return 
     */
    public function fetch(DataTableRequest $request)
    {
        $queryData = $this->sector->select('id', 'name')->get()->toArray();
        $sectorData = [];
        $queryProposal = $this->proposal->get()->toArray();
        $proposalDistributionMemosIds = array_map('current', $this->proposalDistributionMemos->select('proposal_id')->get()->toArray());
        $fpkkIds = array_map('current', $this->fpkk->select('proposal_id')->get()->toArray());
        $pksIds = array_map('current',$this->pks->select('proposal_id')->get()->toArray());
        $bastIds = array_map('current',$this->bast->select('proposal_id')->get()->toArray());

        foreach ($queryData as $sector) {
            $sector['status'] = [
                'FSA' => 0, 
                'SURVEY' => 0,
                'ASSESSMENT' => 0,
                'MEMO' => 0,
                'FPKK' => 0,
                'PKS' => 0,
                'BAST' => 0,
                'SPM' => 0
            ];
            foreach ($queryProposal as $proposal) {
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

        return Paginator::paginateArray($sectorData, $request->page, $request->per_page);
    }
}
