<?php

namespace App\Domain\Report\Applications;

use App\Domain\Proposal\Enums\ProposalType;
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
    )
    {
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
            ->distinct()
            ->select([
                'proposals.id as id',
                'proposals.title',
                'proposals.proposed_budget',
                'proposals.phase as proposal_status',
                'proposals.is_rejected',
                'proposals.type',
                'stakeholders.name as stakeholder_name',
                'stakeholders.proposer as stakeholder_proposer',
                'stakeholders.department as stakeholder_department',
                'proposal_distribution_memos.proposal_id',
                'proposal_distribution_memos.distribution_memo_id',
                'distribution_memos.batch as batch',
                'distribution_memos.status as memo_status',
                'fpkks.status as fpkk_status',
                'fpkks.allocated_budget',
                'pks.status as pks_status',
                'basts.status as bast_status',
                'spms.status as spm_status',
            ])
            ->leftJoin('stakeholders', 'proposals.stakeholder_id', '=', 'stakeholders.id')
            ->leftJoin('proposal_distribution_memos', 'proposals.id', '=', 'proposal_distribution_memos.proposal_id')
            ->leftJoin('distribution_memos', 'distribution_memos.id', '=', 'proposal_distribution_memos.distribution_memo_id')
            ->leftJoin('fpkks', 'fpkks.proposal_id', '=', 'proposals.id')
            ->leftJoin('pks', 'pks.proposal_id', '=', 'proposals.id')
            ->leftJoin('basts', 'basts.proposal_id', '=', 'proposals.id')
            ->leftJoin('spms', 'spms.proposal_id', '=', 'proposals.id')
            ->where('type', ProposalType::TJSL)
            ->when($request->batch, function($query, $batch) {
                return $query->where('batch', '=', $batch);
            })
            ->when($request->search, function($query, $search) {
                return $query
                    ->where('proposals.title', 'like', "%{$search}%")
                    ->orWhere('stakeholders.name', 'like', "%{$search}%")
                    ->orWhere('stakeholders.proposer', 'like', "%{$search}%")
                    ->orWhere('stakeholders.department', 'like', "%{$search}%")
                    ->orWhere('distribution_memos.batch', 'like', "%{$search}%");
            })
            ->when($request->year, function ($query, $year) {
                return $query->whereYear('proposals.created_at', '=', $year);
            })
            ->orderBy($sort, $order);

        return Paginator::paginateStakeholderReport($queryData, $request, $request->page, $request->per_page);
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
