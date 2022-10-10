<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Domain\MasterData\Models\Stakeholder;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ReportStakeholderIndexBudgetApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name'
    ];
    
    const STATUS_STAKEHOLDER_BUDGET = [
        'id' => 0,
        'title' => '',
        'proposed_budget' => '',
        'proposal_status' => '',
        'is_rejected' => false,
        'stakeholder_name' => '',
        'stakeholder_proposer' => '',
        'stakeholder_department' => '',
        'budget' => 0,
        'phase' => 0,
    ];

    public function __construct(
        private Sector $sector, 
        private Proposal $proposal,
        private ProposalDistributionMemo $proposalDistributionMemos,
        private DistributionMemo $distributionMemo,
        private Stakeholder $stakeholder,
    )
    {
    }

    /**
     * Menghitung semua data berdasarkan sector
     *
     * @param array $data
     * @param DataTableRequest $request
     * @return array
     */
    public function statistic(array $data, DataTableRequest $request): array 
    {
        $stakeholderData = [];
        // TODO: Logic might be change
        foreach ($data as &$proposal) {
            $proposal['status'] = self::STATUS_STAKEHOLDER_BUDGET;

            $proposal['status']['id'] = $proposal['id'];
            $proposal['status']['title'] = $proposal['title'];
            $proposal['status']['proposed_budget'] = $proposal['proposed_budget'];
            $proposal['status']['proposal_status'] = $proposal['proposal_status'];
            $proposal['status']['is_rejected'] = $proposal['is_rejected'];
            $proposal['status']['stakeholder_name'] = $proposal['stakeholder_name'];
            $proposal['status']['stakeholder_proposer'] = $proposal['stakeholder_proposer'];
            $proposal['status']['stakeholder_department'] = $proposal['stakeholder_department'];

            $tahap = 1;
            foreach ($proposal['proposal_memo'] as $memo) {
                if ($tahap <= 3) {
                    if ($request->phase && $request->phase > 0 && $request->phase <= 3) {
                        if ($request->phase == $tahap) {
                            $proposal['status']['budget'] = (int)$memo['distribution_memo']['commitment'];
                            $proposal['status']['phase'] = $tahap;
                            array_push($stakeholderData, $proposal['status']);
                        }
                    } else {
                        $proposal['status']['budget'] = (int)$memo['distribution_memo']['commitment'];
                        $proposal['status']['phase'] = $tahap;
                        array_push($stakeholderData, $proposal['status']);
                    }
                }
                $tahap++;
            }
            if (count($proposal['proposal_memo']) == 0 && (!$request->phase || $request->phase <= 0 || $request->phase > 3)) array_push($stakeholderData, $proposal['status']);
        }

        return $stakeholderData;
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'asc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'stakeholder_name');

        $queryData = $this->proposal
            ->select([
                'proposals.id as id',
                'proposals.title',
                'proposals.proposed_budget',
                'proposals.phase as proposal_status',
                'proposals.is_rejected',
                'stakeholders.name as stakeholder_name',
                'stakeholders.proposer as stakeholder_proposer',
                'stakeholders.department as stakeholder_department',
            ])
            ->leftJoin('stakeholders', 'proposals.stakeholder_id', '=', 'stakeholders.id')
            ->with('proposalMemo.distributionMemo')
            ->orderBy($sort, $order)
            ->get()
            ->toArray();

        return Paginator::paginateArray($this->statistic($queryData, $request), $request->page, $request->per_page);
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
                ->distinct()
                ->select('year')
                ->get()
                ->pluck('year')
                ->sort()
                ->values()
                ->toArray()
        );
    }

    /**
     * Fungsi ini untuk mengirim data tahap berdasarkan data yang tersedia
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function phaseOptions(): array
    {
        return convertToSelectOptions(
            ['tahap 1', 'tahap 2', 'tahap 3']
        );
    }
}
