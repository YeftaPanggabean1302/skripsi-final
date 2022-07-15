<?php

namespace App\Http\Controllers\IAM;

use App\Domain\IAM\Applications\RoleCrudApplication;
use App\Domain\IAM\Applications\RoleIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\IAM\Role\RoleCreateRequest;
use App\Http\Requests\IAM\Role\RoleUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoleController extends Controller
{
    public function __construct(
        private RoleCrudApplication $roleCrudApplication,
        private RoleIndexApplication $roleIndexApplication
    )
    {}

    public function indexPage(Request $request)
    {
        $data = $this->roleIndexApplication->fetch($request);
        $props = [
            'data' => $data,
        ];
        return Inertia::render('Roles', $props);
    }

    public function createPage()
    {
        return Inertia::render('Roles/FormRole');
    }

    public function detailPage($id)
    {
        $role = $this->roleCrudApplication->find($id);

        return Inertia::render('Roles/Detail', [
            'role' => $role
        ]);
    }

    public function editPage($id)
    {
        $role = $this->roleCrudApplication->find($id);
        return Inertia::render('Roles/FormRole', [
            'id' => $id,
            'isUpdate' => true,
            'data' => $role
        ]);
    }

    public function create(RoleCreateRequest $request)
    {
        $this->roleCrudApplication->create($request);
        return ApplicationLayer::responseSuccess('/roles', 'Success Create Role');
    }

    public function update($id, RoleUpdateRequest $request)
    {
        $this->roleCrudApplication->update($id, $request);
        return ApplicationLayer::responseSuccess('/roles', 'Success Update Role');
    }

    public function delete($id)
    {
        $this->roleCrudApplication->delete($id);
        return ApplicationLayer::responseSuccess('/roles', 'Success Delete Role');
    }
}
