<?php

namespace App\Domain\Proposal\Applications;

use App\Shareds\Paginator;
use App\Http\Requests\DataTableRequest;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Proposal\Enums\ProposalPhaseType;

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
            ->with('location')
            ->with('sector')

            /**TODO: un-comment if stakeholder functionality is done
            ->with('stakeholder')
             */

            ->when($request->search, function ($query, $search) {
                $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

                return $query->whereRaw("{$concat} like '%{$search}%'")
                    ->orWhereHas('location', function ($query) use ($search) {
                        return $query->where('province', 'like', "%{$search}%");
                    })
                    ->orWhereHas('sector', function ($query) use ($search) {
                        return $query->where('name', 'like', "%{$search}%");
                    });
                    // TODO: un-comment if stakeholder functionality is done
                    // ->orWhereHas('stakeholder', function ($query) use ($search) {
                    //     return $query->where('proposer', 'like', "%{$search}%");
                    // });
                    
            })
            ->where([
                ['phase', ProposalPhaseType::UPLOAD_FINAL],
                ['is_rejected', false],
                ['type', ProposalType::TJSL],
                
                // TODO: Uncomment when Assessment feature is done 
                //['is_assigned_to_memo', false],
            ])
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
