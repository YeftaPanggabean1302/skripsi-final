<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\User;
use App\Shareds\Paginator;
use Illuminate\Http\Request;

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
     * @param Request $request
     * @return Paginator
     */
    public function fetch(Request $request): Paginator
    {
        $order = getValueOrDefault($request->order,['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->user
            ->when($request->search, function ($query, $search) {
                $concat = "concat([" . implode("], ' ', [", self::ALLOW_TO_SORT_AND_SEARCH) . "]. ' ')";
                return $query->whereRaw("${$concat} like '%{$search}%'");
            })
            ->when($request->role_id, function ($query, $role_id) {
                return $query->whereRoleId($role_id);
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
