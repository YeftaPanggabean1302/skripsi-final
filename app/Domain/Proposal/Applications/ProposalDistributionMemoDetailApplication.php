<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalType;
use App\Shareds\Paginator;
use App\Http\Requests\DataTableRequest;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\ProposalDistributionMemo;

class ProposalDistributionMemoDetailApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
    ];

    public function __construct(
        private ProposalDistributionMemo $proposalMemo,
        private Proposal $proposal,
    )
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
    public function fetch(DataTableRequest $request, int $id): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->proposalMemo
            ->with(['proposal', 'proposal.location', 'proposal.sector', 'proposal.beneficiary'])
            ->where('distribution_memo_id', $id)
            ->when($request->search, function ($query, $search) {
                $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

                return $query
                    ->whereRaw("{$concat} like '%{$search}%'")
                    ->orWhereHas('proposal', fn ($query) => $query->where('title', 'like', "%{$search}%"))
                    ->orWhereHas('proposal.location', fn ($query) => $query->where('region', 'like', "%{$search}%"))
                    ->orWhereHas('proposal.sector', fn ($query) => $query->where('name', 'like', "%{$search}%"))
                    ->orWhereHas('proposal.beneficiary', fn ($query) => $query->where('company_name', 'like', "%{$search}%"));
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Menampilkan data proposal yang ada di proposal distribution memo
     *
     * @param DataTableRequest $request
     * @param integer $id
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function fetchProposalExists(int $id): \Illuminate\Database\Eloquent\Collection
    {
        $queryData = $this->proposal
            ->with([
                'location',
                'sector',
                'assessment',
                'beneficiary',
                'proposalMemo' => fn ($query) => $query->where('distribution_memo_id', $id),
            ])
            ->where([
                ['is_rejected', false],
                ['type', ProposalType::TJSL],
            ])
            ->where(fn ($query) => $query->where('is_assigned_to_memo', true))
            ->whereHas('assessment', fn ($query) => $query->where('status', ProposalStatus::DONE))
            ->whereHas('proposalMemo', fn ($query) => $query->where('distribution_memo_id', $id));

        return $queryData->get();
    }
}
