<?php

namespace App\Domain\Proposal\Applications;

use App\Shareds\Paginator;
use App\Http\Requests\DataTableRequest;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\ProposalDistributionMemo;

class ProposalDistributionMemoDetailApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
    ];

    public function __construct(private ProposalDistributionMemo $proposalMemo)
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
            ->where('distribution_memo_id', $id)
            ->with('proposal')
            ->with('proposal.sector')
            ->with('proposal.location')

            /**TODO: un-comment if stakeholder functionality is done
            ->with('stakeholder')
             */

            ->when($request->search, function ($query, $search) {
                $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

                return $query->whereRaw("{$concat} like '%{$search}%'")
                    ->orWhereHas('proposal', function ($query) use ($search) {
                        return $query->where('title', 'like', "%{$search}%");
                    })
                    ->orWhereHas('proposal.location', function ($query) use ($search) {
                        return $query->where('province', 'like', "%{$search}%");
                    })
                    ->orWhereHas('proposal.sector', function ($query) use ($search) {
                        return $query->where('name', 'like', "%{$search}%");
                    });
                    // TODO: un-comment if stakeholder functionality is done
                    // ->orWhereHas('stakeholder', function ($query) use ($search) {
                    //     return $query->where('proposer', 'like', "%{$search}%");
                    // });
                    
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
