<?php

namespace App\Http\Controllers\IAM;

use App\Domain\IAM\Applications\RolePermissionCrudApplication;
use App\Domain\IAM\Applications\RolePermissionIndexApplication;
use App\Domain\IAM\Services\PermissionService;
use App\Domain\IAM\Services\RoleService;
use App\Http\Controllers\Controller;
use App\Http\Requests\IAM\RolePermission\RolePermissionCreateRequest;
use App\Http\Requests\IAM\RolePermission\RolePermissionUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RolePermissionController extends Controller
{
    public function __construct(
        public RolePermissionIndexApplication $rolePermissionIndexApplication,
        public RolePermissionCrudApplication $rolePermissionCrudApplication,
        public PermissionService $permissionService,
        public RoleService $roleService,
    )
    {
    }

    /**
     * Menampilkan halaman semua data
     *
     * @param Request $request
     * @return Response
     */
    public function index(Request $request): Response
    {
        $data = $this->rolePermissionIndexApplication->fetch($request);
        $props = [
            'data' => $data,
        ];

        return Inertia::render('RolePermissions', $props);
    }

    /**
     * Menampilkan halaman tambah data
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('RolePermissions/FormRolePermission', [
            'permissions' => $this->rolePermissionCrudApplication->withGroupingTitle()
        ]);
    }

    /**
     * Menampilkan halaman detail data
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $data = $this->rolePermissionCrudApplication->showRolePermissionsById($id);

        return Inertia::render('RolePermissions/Detail', [
            'id' => $id,
            'data' => $data
        ]);
    }

    /**
     * Menampilkan halaman ubah data
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $data = $this->rolePermissionCrudApplication->editRolePermissionsById($id);

        return Inertia::render('RolePermissions/FormRolePermission', [
            'isUpdate' => true,
            'data' => $data,
            'permissions' => $this->rolePermissionCrudApplication->withGroupingTitle()
        ]);
    }

    /**
     * Aksi simpan data baru
     *
     * @param RolePermissionCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(RolePermissionCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->rolePermissionCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/role-permissions', 'Berhasil menyimpan data role baru');
    }

    /**
     * Aksi simpan perubahan data
     *
     * @param int $id
     * @param RolePermissionUpdateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(int $id, RolePermissionUpdateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->rolePermissionCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess('/role-permissions', 'Berhasil menyimpan perubahan data role');
    }

    /**
     * Aksi menghapus data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->rolePermissionCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/role-permissions', 'Berhasil menghapus data role');
    }
}
