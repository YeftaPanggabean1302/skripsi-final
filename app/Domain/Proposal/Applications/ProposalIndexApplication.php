<?php

namespace App\Domain\Proposal\Applications;

use App\Shareds\Paginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use App\Http\Requests\DataTableRequest;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalPhaseType;

class ProposalIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'title',
        'proposal_number',
        'proposals.status'
    ];

    public function __construct(private readonly Proposal $proposal)
    {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * Protection search in query raw
     * ref: https://www.stackhawk.com/blog/sql-injection-prevention-laravel/
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request,  ?int $userId): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');
        $phase = $request->phase ? strtolower($request->phase) : null;

        // ref: https://youtu.be/lRi1-RYnQ7A?t=277
        $queryData = $this->proposal
            ->select([
                'proposals.*',
                'beneficiaries.company_name as beneficiary_company_name',
                'locations.province as location_province',
                'stakeholders.institution as stakeholder_institution',
                'stakeholders.proposer as stakeholder_proposer',
                'fsas.status as fsas_status',
                'surveys.status as surveys_status',
                'assessments.status as assessments_status',
                DB::raw("FORMAT(proposals.created_at, 'yyyy') as year")
            ])
            ->leftJoin('stakeholders', 'proposals.stakeholder_id', '=', 'stakeholders.id')
            ->leftJoin('beneficiaries', 'proposals.beneficiary_id', '=', 'beneficiaries.id')
            ->leftJoin('locations', 'proposals.location_id', '=', 'locations.id')
            ->leftJoin('fsas', 'fsas.proposal_id', '=', 'proposals.id')
            ->leftJoin('surveys', 'surveys.proposal_id', '=', 'proposals.id')
            ->leftJoin('assessments', 'assessments.proposal_id', '=', 'proposals.id')
            ->when($userId, function ($query, $userId) {
                return $query->where('proposals.created_by', $userId);
            })
            ->when($request->search, function ($query, $search) {
                return $query
                    ->where('proposals.title', 'like', "%{$search}%")
                    ->orWhere('proposals.proposal_number', 'like', "%{$search}%")
                    ->orWhere('stakeholders.institution', 'like', "%{$search}%")
                    ->orWhere('stakeholders.proposer', 'like', "%{$search}%")
                    ->orWhere('beneficiaries.company_name', 'like', "%{$search}%")
                    ->orWhere('locations.province', 'like', "%{$search}%");
            })
            ->when($request->phase, function ($query) use ($phase) {
                if ($phase === Str::lower(ProposalPhaseType::REJECTED)) {
                    return $query->where(
                        fn ($query) => $query
                            ->where('fsas.status', 'like',"%{$phase}%")
                            ->orWhere('surveys.status', 'like',"%{$phase}%")
                            ->orWhere('assessments.status', 'like',"%{$phase}%")
                    );
                } else {
                    return $query->where('phase', $phase);
                }
            })
            ->when($request->phase && $request->phase !== ProposalPhaseType::DONE && $request->status, function ($query) use ($request, $phase) {
                if ($request->status === ApprovalState::REJECTED) {
                    return $query->where('is_rejected', true);
                } else if ($request->status === ProposalStatus::DRAFT) {
                    return $query->where('is_draft', true);
                } else if ($request->status === ProposalStatus::DONE) {
                    return $query->where('is_rejected', false)->where("{$phase}s.status", $request->status);
                } else {
                    return $query->where("{$phase}s.status", $request->status);
                }
            })
            ->when($sort === 'year',
                fn ($query) => $query->orderBy('year', 'desc')->where('phase', ProposalStatus::DONE),
            )->when($sort === 'status',
                fn ($query) => $query->orderByRaw("
                    CASE
                        WHEN proposals.phase = '".ProposalPhaseType::DONE."' THEN 1
                        WHEN proposals.phase = '".ProposalPhaseType::ASSESSMENT."' THEN 2
                        WHEN proposals.phase = '".ProposalPhaseType::SURVEY."' THEN 3
                        WHEN proposals.phase = '".ProposalPhaseType::FSA."' THEN 4
                        WHEN proposals.phase = '".ProposalPhaseType::REJECTED."' THEN 5
                    END ".$order."
                "),
                fn ($query) => $query->orderBy($sort, $order)
            );

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
