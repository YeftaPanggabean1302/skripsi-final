<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\Permission;
use App\Domain\IAM\Services\PermissionService;
use App\Http\Requests\IAM\Permission\PermissionCreateRequest;
use App\Http\Requests\IAM\Permission\PermissionUpdateRequest;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\Request;

class PermissionCrudApplication
{
    public PermissionService $permissionService;

    public function __construct(PermissionService $permissionService)
    {
        $this->permissionService = $permissionService;
    }

    public function find($id): Permission
    {
        return $this->permissionService->findById($id);
    }

    public function getAll(): Collection
    {
        return $this->permissionService->findAll();
    }

    public function update($id, PermissionUpdateRequest $request): void
    {
        $permission = $this->find($id);
        $permission->fill($request->toArray());

        $this->permissionService->update($permission);
    }

}
