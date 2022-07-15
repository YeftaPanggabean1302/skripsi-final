<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\Permission;
use App\Shareds\Paginator;
use Illuminate\Http\Request;

class PermissionIndexApplication
{
    const ALLOW_TO_SORT = ["name", "key"];

    public function __construct(public Permission $permission) {}

    public function fetch(Request $request): Paginator
    {
        $order = getValueOrDefault($request->order, ["desc", "asc"], "desc");
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT, "id");

        $queryData = $this->permission->when($request->search, function ($query, $search) {
            $query-> whereRaw(
                "concat(name, ' ', `key`, ' ') like '%{$search}%'"
            );
        })->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
