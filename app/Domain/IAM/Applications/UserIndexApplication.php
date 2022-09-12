<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\User;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class UserIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
        'email',
    ];

    public function __construct(public User $user)
    {
    }

    /**
     * Menampilkan data semua lokasi berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order,['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

        $queryData = $this->user
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->when($request->role_id, fn($query, $role_id) => $query->whereRoleId($role_id))
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
