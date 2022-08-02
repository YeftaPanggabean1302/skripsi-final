<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Services\RoleService;
use App\Http\Requests\IAM\Role\RoleCreateRequest;
use App\Http\Requests\IAM\Role\RoleUpdateRequest;
use Illuminate\Database\Eloquent\Collection;

class RoleCrudApplication
{
    public function __construct(protected RoleService $roleService)
    {
    }

    public function find(int $id): Role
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

    public function update(int $id, RoleUpdateRequest $request): void
    {
        $role = $this->find($id);
        $role->fill($request->toArray());

        $this->roleService->update($role);
    }

    public function delete(int $id): void
    {
        $this->roleService->delete($id);
    }

    public function getOptions()
    {
        return $this->getAll()
            ->map(function ($role) {
                return [
                    'value' => $role->id,
                    'label' => $role->name,
                ];
            })
            ->toArray();
    }

}
