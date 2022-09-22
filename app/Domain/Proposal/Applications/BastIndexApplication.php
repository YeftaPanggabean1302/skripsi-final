<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\Bast;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class BastIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'bast_number',
        'company_name',
        'secondary_party'
    ];

    public function __construct(private Bast $bast)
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

        // ref: https://youtu.be/lRi1-RYnQ7A?t=277
        $queryData = $this->bast
            ->select([
                'basts.*',
            ])
            ->when($request->search, function ($query, $search) use ($concat) {
                return $query->where($concat, 'like', "%{$search}%");
            })
            ->when($request->status, function ($query, $status) {
                return $query->where('status', $status);
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
