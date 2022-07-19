<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Services\RoleService;
use App\Http\Requests\IAM\Role\RoleCreateRequest;
use App\Http\Requests\IAM\Role\RoleUpdateRequest;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\Request;

class RoleCrudApplication
{
    public RoleService $roleService;

    public function __construct(RoleService $roleService)
    {
        $this->roleService = $roleService;
    }

    public function find($id): Role
    {
        return $this->roleService->findById($id);
    }

    public function getAll(): Collection
    {
        return $this->roleService->findAll();
    }

    public function create(RoleCreateRequest $request): void
    {
        $role = new Role();
        $role->fill($request->toArray());

        $this->roleService->create($role);
    }

    public function update($id, RoleUpdateRequest $request): void
    {
        $role = $this->find($id);
        $role->fill($request->toArray());

        $this->roleService->update($role);
    }

    public function delete($id): void
    {
        $this->roleService->delete($id);
    }

    public function getOptions()
    {
        return $this->getAll()->map(function ($role) {
            return [
                'value' => $role->id,
                'label' => $role->name,
            ];
        })->toArray();
    }

}
