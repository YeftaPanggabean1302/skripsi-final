<?php

namespace App\Http\Controllers\IAM;

use App\Domain\IAM\Applications\PermissionCrudApplication;
use App\Domain\IAM\Applications\RoleCrudApplication;
use App\Domain\IAM\Applications\RoleIndexApplication;
use App\Domain\IAM\Applications\RolePermissionCrudApplication;
use App\Domain\IAM\Applications\RolePermissionIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\IAM\RolePermission\RolePermissionCreateRequest;
use App\Http\Requests\IAM\RolePermission\RolePermissionUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RolePermissionController extends Controller
{
    public function __construct(
        private RoleCrudApplication $roleCrudApplication,
        private PermissionCrudApplication $permissionCrudApplication,
        private RolePermissionCrudApplication $rolePernmissionCrudApplication,
        private RolePermissionIndexApplication $rolePermissionIndexApplication,
        private RoleIndexApplication $roleIndexApplication,
    )
    {}

    public function indexPage(Request $request)
    {
        $data = $this->roleIndexApplication->fetch($request);
        $props = [
            'data' => $data,
        ];
        return Inertia::render('RolePermissions', $props);
    }

    public function detailPage($id)
    {
        $role = $this->roleCrudApplication->find($id);
        return Inertia::render('RolePermissions/Detail', [
            'id' => $id,
            'data' => $role,
            'permissionGroup' => config('permission-list')
        ]);
    }

    public function createPage()
    {
        $roles = $this->roleCrudApplication->getAll();
        return Inertia::render('RolePermissions/FormRolePermission', [
            'roles' => $roles->toArray(),
            'permissionGroup' => config('permission-list')
        ]);
    }

    public function editPage($id)
    {
        $roles = $this->roleCrudApplication->getAll();
        $role = $this->roleCrudApplication->find($id);
        return Inertia::render('RolePermissions/FormRolePermission', [
            'id' => $id,
            'isUpdate' => true,
            'roles' => $roles->toArray(),
            'data' => $role,
            'permissionGroup' => config('permission-list')
        ]);
    }

    public function create(RolePermissionCreateRequest $request)
    {
        $this->rolePernmissionCrudApplication->create($request);
        return ApplicationLayer::responseSuccess('/role-permissions', 'Success Create Role Permission');
    }

    public function update(RolePermissionUpdateRequest $request)
    {
        $this->rolePernmissionCrudApplication->updateByRolePermission($request);
        return ApplicationLayer::responseSuccess('/role-permissions', 'Success Update Role Permission');
    }
    public function delete($id)
    {
        $this->rolePernmissionCrudApplication->delete($id);
        return ApplicationLayer::responseSuccess('/role-permissions', 'Success Delete Role Permission');
    }
}
