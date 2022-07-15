<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\RolePermission;
use App\Shareds\Paginator;
use Illuminate\Http\Request;

class RolePermissionIndexApplication
{
    const ALLOW_TO_SORT = ["id"];

    public function __construct(public RolePermission $rolePermission) {}

    public function fetch(Request $request): Paginator
    {
        $order = getValueOrDefault($request->order, ["desc", "asc"], "desc");
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT, "id");

        $queryData = $this->rolePermission
            ->with(['role', 'permission'])
            ->when($request->search, function ($query, $search) {
                $query->whereHas('permission', function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%");
                    return $query;
                })
                ->whereHas('role', function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%");
                    return $query;
                });
            })
            ->orderBy($sort, $order);

            return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
