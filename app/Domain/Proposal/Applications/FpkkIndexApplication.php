<?php

namespace App\Domain\Proposal\Applications;

use App\Shareds\Paginator;
use App\Domain\Proposal\Models\Fpkk;
use App\Http\Requests\DataTableRequest;

class FpkkIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'fpkk_number',
        'activity_name',
        'status'
    ];

    public function __construct(public Fpkk $fpkk)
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
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

        $queryData = $this->fpkk
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->when($request->status, fn($query, $status) => $query->orWhere('status', "%{$status}%"))
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
