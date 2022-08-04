<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Services\RolePermissionService;
use App\Domain\IAM\Services\RoleService;
use App\Http\Requests\IAM\RolePermission\RolePermissionCreateRequest;
use App\Http\Requests\IAM\RolePermission\RolePermissionUpdateRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class RolePermissionCrudApplication
{
    public function __construct(
        private RoleService $roleService,
        private RolePermissionService $rolePermissionService,
    )
    {
    }

    /**
     * Fungsi ini untuk menyimpan data role permissions
     *
     * @param RolePermissionCreateRequest $request
     * @return void
     */
    public function create(RolePermissionCreateRequest $request): void
    {
        DB::transaction(function () use ($request) {
            // simpan role baru
            $role = new Role();
            $role->fill([
                'name' => $request->roleName,
                'key' => Str::slug($request->roleName),
            ]);
            $this->roleService->create($role);

            // sync role permissions
            $role = $this->roleService->findByKey($role->key);
            $this->rolePermissionService->sync($role->id, $request->groupPermissions);

            return $role;
        });
    }

    /**
     * Fungsi ini untuk memperbaharui data role permissions
     *
     * @param integer $id
     * @param RolePermissionUpdateRequest $request
     * @return void
     */
    public function update(int $id, RolePermissionUpdateRequest $request): void
    {
        DB::transaction(function () use ($id, $request) {
            // update role baru
            $role = $this->roleService->findById($id);
            $role->fill([
                'name' => $request->roleName,
                'key' => Str::slug($request->roleName),
            ]);
            $this->roleService->update($role);

            // sync role permissions
            $role = $this->roleService->findByKey($role->key);
            $this->rolePermissionService->sync($role->id, $request->groupPermissions);

            return $role;
        });
    }

    /**
     * Fungsi ini untuk menghapus data berdasarkan request role id
     *
     * @param integer $id
     * @return void
     */
    public function delete(int $id): void
    {
        DB::transaction(function () use ($id) {
            $this->roleService->findById($id);

            $this->rolePermissionService->detachByRoleId($id);
            $this->roleService->delete($id);
        });
    }

    /**
     * Fungsi ini untuk mendapatkan daftar permissions yang sudah di grouping berdasarkan parent permissions
     *
     * @return array
     */
    public function withGroupingTitle(): array
    {
        return collect(config('permission-list'))->map(function ($values, $key) {
            $title = (string) Str::of($key)->snake(' ')->title();

            return [
                'label' => $title,
                'key' => $key,
                'permissions' => collect($values)->map(function ($value) {
                    $title = (string) Str::of($value)->after('backoffice-')->slug(' ')->title();

                    return [
                        'label' => $title,
                        'key' => $value,
                        'isChecked' => false
                    ];
                })->toArray()
            ];
        })->values()->toArray();
    }

    /**
     * Fungsi ini untuk menampilkan data di halaman edit role permission
     *
     * @param integer $id
     * @return array
     */
    public function editRolePermissionsById(int $id): array
    {
        $rolePermissions = $this->roleService->findById($id);

        return [
            'id' => $rolePermissions->id,
            'name' => $rolePermissions->name,
            'permissions' => $rolePermissions->permissions->pluck('key')
        ];
    }

    /**
     * Fungsi ini untuk menampilkan data di halaman detail role permission
     *
     * @param integer $id
     * @return array
     */
    public function showRolePermissionsById(int $id): array
    {
        $rolePermissions = $this->roleService->findById($id);

        return [
            'id' => $rolePermissions->id,
            'name' => $rolePermissions->name,
            'permissions' => $rolePermissions->permissions->pluck('name')
        ];
    }
}
