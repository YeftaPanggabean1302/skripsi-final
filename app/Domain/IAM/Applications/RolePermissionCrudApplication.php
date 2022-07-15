<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\RolePermission;
use App\Domain\IAM\Services\PermissionService;
use App\Domain\IAM\Services\RolePermissionService;
use App\Http\Requests\IAM\RolePermission\RolePermissionCreateRequest;
use App\Http\Requests\IAM\RolePermission\RolePermissionUpdateRequest;
use Illuminate\Database\Eloquent\Collection;

class RolePermissionCrudApplication
{

    const ALLOW_TO_SORT = [""];
    public RolePermissionService $rolePermissionService;
    public PermissionService $permissionService;

    public function __construct(
        RolePermissionService $rolePermissionService,
        PermissionService $permissionService
    ) {
        $this->rolePermissionService = $rolePermissionService;
        $this->permissionService = $permissionService;
    }

    public function find($id): RolePermission
    {
        return $this->rolePermissionService->findById($id);
    }

    public function getAll(): Collection
    {
        return $this->rolePermissionService->findAll();
    }

    public function create(RolePermissionCreateRequest $request): void
    {
        $this->bulkCreate($request);
    }

    public function update($id, RolePermissionUpdateRequest $request): void
    {
        $role = $this->find($id);
        $role->fill([
            'role_id' => $request->roleId,
            'permission_id' => $request->permissionId,
        ]);

        $this->rolePermissionService->update($role);
    }

    public function updateByRolePermission(RolePermissionUpdateRequest $request): void
    {
        $this->deleteByRoleId($request->roleId);
        $this->bulkCreate($request);
    }

    private function bulkCreate($request)
    {
        $data = [];
        $permissionKeys = $request->permissionKeys;
        $permissions = $this->permissionService->findByKeys($permissionKeys);
        $permissionsMapped = $permissions->mapWithKeys(function ($permission) {
            return [
                $permission->key => $permission->id
            ];
        });

        for ($i = 0; $i < count($permissionKeys); $i++) {
            array_push($data, [
                'role_id' => $request->roleId,
                'permission_id' => $permissionsMapped[$permissionKeys[$i]],
            ]);
        }

        $this->rolePermissionService->bulkCreate($data);
    }

    public function delete($id): void
    {
        $this->rolePermissionService->delete($id);
    }

    public function deleteByRoleId($id): void
    {
        $this->rolePermissionService->deleteByRoleId($id);
    }
}
