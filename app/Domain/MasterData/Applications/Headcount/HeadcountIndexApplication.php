<?php

namespace App\Domain\MasterData\Applications\Headcount;

use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
use App\Domain\MasterData\Models\Headcount;

class HeadcountIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'headcount_load',
        'available_budget',
        'year',
    ];

    public function __construct(public Headcount $headcount)
    {
    }

    /**
     * Menampilkan data semua headcount berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

        $queryData = $this->headcount
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->when($request->status === 'true', fn($query, $status) => $query->where('year', '>=', date('Y')))
            ->when($request->status === 'false', fn($query, $status) => $query->where('year', '<', date('Y')))
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
