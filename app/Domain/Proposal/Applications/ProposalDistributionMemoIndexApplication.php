<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Enums\ProposalStatus;
use App\Shareds\Paginator;
use App\Http\Requests\DataTableRequest;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalType;

class ProposalDistributionMemoIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'title',
    ];

    public function __construct(private Proposal $proposal)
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
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->proposal
            ->with(['location', 'sector', 'assessment', 'stakeholder', 'beneficiary'])
            ->where([
                ['is_rejected', false],
                ['type', ProposalType::TJSL],
                ['is_assigned_to_memo', false],
                ['is_usable', true]
            ])
            ->whereHas('assessment', fn ($query) => $query->where('status', ProposalStatus::DONE))
            ->when($request->search, function ($query, $search) {
                $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

                return $query
                    ->whereRaw("{$concat} like '%{$search}%'")
                    ->orWhereHas('location', fn ($query) => $query->where('region', 'like', "%{$search}%"))
                    ->orWhereHas('sector', fn ($query) => $query->where('name', 'like', "%{$search}%"))
                    ->orWhereHas('stakeholder', fn ($query) => $query->where('proposer', 'like', "%{$search}%"))
                    ->orWhereHas('beneficiary', fn ($query) => $query->where('company_name', 'like', "%{$search}%"));
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
