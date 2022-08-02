<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\Role;
use App\Shareds\Paginator;
use Illuminate\Http\Request;

class RolePermissionIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
        'key',
    ];

    public function __construct(public Role $role)
    {
    }

    /**
     * Menampilkan data semua lokasi berdasarkan request sort dan search
     *
     * @param Request $request
     * @return Paginator
     */
    public function fetch(Request $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->role->with('permissions')->when($request->search, function ($query, $search) {
            $concat = "concat([" . implode("], ' ', [", self::ALLOW_TO_SORT_AND_SEARCH) . "]. ' ')";
            return $query->whereRaw("${$concat} like '%{$search}%'");
        })->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
