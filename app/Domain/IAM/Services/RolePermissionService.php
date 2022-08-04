<?php

namespace App\Domain\IAM\Services;

use App\Domain\IAM\Models\RolePermission;
use App\Shareds\BaseService;

class RolePermissionService extends BaseService
{
    protected $with = [
        'role',
        'permission'
    ];

    public function __construct(
        private RolePermission $rolePermission,
        private PermissionService $permissionService,
    )
    {
        parent::__construct($rolePermission);
    }

    /**
     * Sync role permission dengan mengupdate data id permissions
     *
     * @param integer $roleId
     * @param array $permissionKeys
     * @return void
     */
    public function sync(int $roleId, array $permissionKeys): void
    {
        $permissions = $this->permissionService->findByKeys($permissionKeys);
        $this->rolePermission->where('role_id', $roleId)->delete();
        $permissions->each(function ($permission) use ($roleId) {
            $this->rolePermission->create([
                'role_id' => $roleId,
                'permission_id' => $permission->id,
            ]);
        });
    }
}
