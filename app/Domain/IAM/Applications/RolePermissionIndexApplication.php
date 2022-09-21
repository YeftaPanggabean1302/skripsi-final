<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\Role;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class RolePermissionIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
    ];

    public function __construct(public Role $role)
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
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

        $queryData = $this->role
            ->with('permissions')
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->orderBy('id', 'desc');

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
