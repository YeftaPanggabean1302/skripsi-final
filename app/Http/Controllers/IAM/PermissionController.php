<?php

namespace App\Http\Controllers\IAM;

use App\Domain\IAM\Applications\PermissionCrudApplication;
use App\Domain\IAM\Applications\PermissionIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\IAM\Permission\PermissionCreateRequest;
use App\Http\Requests\IAM\Permission\PermissionUpdateRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PermissionController extends Controller
{
    public function __construct(
        private PermissionCrudApplication $permissionCrudApplication,
        private PermissionIndexApplication $permissionIndexApplication,
    )
    {
    }

    public function indexPage(Request $request)
    {
        $data = $this->permissionIndexApplication->fetch($request);

        return Inertia::render('Permissions', [
            'data' => $data,
        ]);
    }

    public function createPage()
    {
        return Inertia::render('Permissions/FormPermission');
    }

    public function detailPage($id)
    {
        $permission = $this->permissionCrudApplication->find($id);
        return Inertia::render('Permissions/Detail', [
            'data' => $permission->toArray()
        ]);
    }

    public function editPage($id)
    {
        $permission = $this->permissionCrudApplication->find($id);
        return Inertia::render('Permissions/FormPermission', [
            'id' => $id,
            'isUpdate' => true,
            'data' => $permission->toArray()
        ]);
    }

    public function update($id, PermissionUpdateRequest $request)
    {
        $this->permissionCrudApplication->update($id, $request);
        return Inertia::location('/permissions');
    }
}
