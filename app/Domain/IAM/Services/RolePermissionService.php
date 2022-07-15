<?php

namespace App\Domain\IAM\Services;

use App\Domain\IAM\Models\RolePermission;
use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;

class RolePermissionService extends BaseService
{
    protected $with = ['role', 'permission'];

    public function __construct(RolePermission $rolePermission)
    {
        parent::__construct($rolePermission);
    }

    public function deleteByRoleId($roleId): void
    {
        $this->model->where('role_id', $roleId)->delete();
    }

    public function bulkCreate(array $data): void
    {
        DB::table('role_permissions')->insert($data);
    }
}
