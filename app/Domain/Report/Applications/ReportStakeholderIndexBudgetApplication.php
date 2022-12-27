<?php

namespace App\Domain\Report\Applications;

use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\Proposal;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
use Illuminate\Support\Facades\DB;

class ReportStakeholderIndexBudgetApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name'
    ];

    public function __construct(
        private Proposal $proposal,
        private DistributionMemo $distributionMemo,
    ) {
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
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->proposal
            ->newQuery()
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
            $this->proposal
                ->select(DB::raw('YEAR(created_at) as year'))
                ->distinct()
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
            $this->distributionMemo
                ->has('proposalMemo')
                ->with('proposalMemo')
                ->distinct()
                ->select('batch')
                ->get()
                ->pluck('batch')
                ->sort()
                ->values()
                ->toArray()
        );
    }
}
