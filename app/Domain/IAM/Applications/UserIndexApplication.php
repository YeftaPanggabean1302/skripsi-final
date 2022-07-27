<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\User;
use App\Shareds\Paginator;
use Illuminate\Http\Request;

class UserIndexApplication
{
    const ALLOW_TO_SORT = ["name", "email"];

    public function __construct(public User $user)
    {}

    public function fetch(Request $request): Paginator
    {
        $order = getValueOrDefault($request->order, ["desc", "asc"], "desc");
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT, "id");

        $queryData = $this->user
            ->when($request->search, function ($query, $search) {
                $query-> whereRaw(
                    "concat([name], ' ', [email], ' ') like '%{$search}%'"
                );
            })
            ->when($request->role_id, function ($query, $role_id) {
                return $query->whereRoleId($role_id);
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
