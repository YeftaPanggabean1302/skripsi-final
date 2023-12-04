<?php

namespace App\Domain\IAM\Services;

use App\Domain\IAM\Models\Permission;
use App\Shareds\BaseService;

class PermissionService extends BaseService
{
    public function __construct(private Permission $permission)
    {
        parent::__construct($permission);
    }

    /**
     * Pencarian data berdasarkan key berupa array
     *
     * @param array $keys
     * @return \Illuminate\Database\Eloquent\Collection|array
     */
    public function findByKeys(array $keys): \Illuminate\Database\Eloquent\Collection | array
    {
        return $this->permission->whereIn('key', $keys)->get();
    }

    public function getPermissionByRole(int $roleId): \Illuminate\Database\Eloquent\Collection | array
    {
        return $this->permission->whereHas('roles', function ($query) use ($roleId) {
            $query->where('role_id', $roleId);
        })->get();
    }
}
