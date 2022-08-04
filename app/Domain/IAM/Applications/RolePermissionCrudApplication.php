<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Services\RolePermissionService;
use App\Domain\IAM\Services\RoleService;
use App\Http\Requests\IAM\RolePermission\RolePermissionCreateRequest;
use Illuminate\Http\Request;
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

    public function create(RolePermissionCreateRequest $request)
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

    public function update(int $id, Request $request)
    {
        //
    }

    public function delete(int $id)
    {
        //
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
}
