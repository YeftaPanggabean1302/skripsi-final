<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Proposal;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ProposalIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'title',
    ];

    public function __construct(public Proposal $proposal)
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
            ->when($request->search, function ($query, $search) {
                $splitJoin = implode("], ' ', [", self::ALLOW_TO_SORT_AND_SEARCH);
                $concat = "concat([" . $splitJoin . "], ' ')";

                return $query->whereRaw("{$concat} like '%{$search}%'")
                    ->orWhereHas('location', function ($query, $search) {
                        return $query->where('province', 'like', "%{$search}%");
                    });
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
