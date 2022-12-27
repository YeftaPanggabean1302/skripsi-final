<?php

namespace App\Domain\Report\Applications;

use App\Domain\Proposal\Models\Proposal;

class ReportStakeholderApplication
{
    public function __construct(
        private readonly Proposal $proposal,
    )
    {
    }

    /**
     * Download query stakeholder by proposals
     *
     * @param $request
     * @return array|\Illuminate\Database\Eloquent\Collection|\Illuminate\Support\Collection
     */
    public function queryDownload($request): array|\Illuminate\Database\Eloquent\Collection|\Illuminate\Support\Collection
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'asc');
        $sort = getValueOrDefault($request->sort, ['title'], 'id');

        $queryData = $this->proposal
            ->select([
                'proposals.id as id',
                'proposals.title',
                'proposals.proposed_budget',
                'proposals.is_rejected',
                'proposals.type',
                'stakeholders.name as stakeholder_name',
                'stakeholders.proposer as stakeholder_proposer',
                'stakeholders.department as stakeholder_department',
                'distribution_memos.batch as batch',
                // `{phase}_status` attributes will be used in detail resource to get the last status of each proposal.
                'proposals.phase as proposal_status',
                'fsas.status as fsa_status',
                'surveys.status as survey_status',
                'assessments.status as assessment_status',
                'distribution_memos.status as memo_status',
                'fpkks.status as fpkk_status',
                'pks.status as pks_status',
                'basts.status as bast_status',
                'spms.status as spm_status',
            ])
            ->leftJoin('stakeholders', 'proposals.stakeholder_id', '=', 'stakeholders.id')
            ->leftJoin('fsas', 'fsas.proposal_id', '=', 'proposals.id')
            ->leftJoin('surveys', 'surveys.proposal_id', '=', 'proposals.id')
            ->leftJoin('assessments', 'assessments.proposal_id', '=', 'proposals.id')
            ->leftJoin('proposal_distribution_memos', 'proposals.id', '=', 'proposal_distribution_memos.proposal_id')
            ->leftJoin('distribution_memos', 'distribution_memos.id', '=', 'proposal_distribution_memos.distribution_memo_id')
            ->leftJoin('fpkks', 'fpkks.proposal_id', '=', 'proposals.id')
            // Warning: PKS is soft-delete, so make sure only join the un-deleted PKS to avoid duplicate rows.
            ->leftJoin('pks', function ($join) {
                $join->on('pks.proposal_id', '=', 'proposals.id')
                    ->whereNull('pks.deleted_at');
            })
            ->leftJoin('basts', 'basts.proposal_id', '=', 'proposals.id')
            ->leftJoin('spms', 'spms.proposal_id', '=', 'proposals.id')
            ->when($request->batch, function ($query, $batch) {
                return $query->where('batch', '=', $batch);
            })
            ->when($request->search, function ($query, $search) {
                return $query->where(function ($query) use ($search) {
                    $query->where('proposals.title', 'like', "%{$search}%")
                        ->orWhere('stakeholders.name', 'like', "%{$search}%")
                        ->orWhere('stakeholders.proposer', 'like', "%{$search}%")
                        ->orWhere('stakeholders.department', 'like', "%{$search}%")
                        ->orWhere('distribution_memos.batch', 'like', "%{$search}%");
                });
            })
            ->when($request->year, function ($query, $year) {
                return $query->whereYear('proposals.created_at', '=', $year);
            })
            ->groupBy(
                'proposals.id',
                'proposals.title',
                'proposals.proposed_budget',
                'proposals.is_rejected',
                'proposals.type',
                'stakeholders.name',
                'stakeholders.proposer',
                'stakeholders.department',
                'distribution_memos.batch',
                'proposals.phase',
                'fsas.status',
                'surveys.status',
                'assessments.status',
                'distribution_memos.status',
                'fpkks.status',
                'pks.status',
                'basts.status',
                'spms.status',
            )
            ->orderBy($sort, $order)
            ->get();

        return $queryData;
    }
}
