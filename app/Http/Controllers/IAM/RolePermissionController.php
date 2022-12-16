<?php

namespace App\Http\Controllers\IAM;

use App\Domain\IAM\Applications\RolePermissionCrudApplication;
use App\Domain\IAM\Applications\RolePermissionIndexApplication;
use App\Domain\IAM\Services\PermissionService;
use App\Domain\IAM\Services\RoleService;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\IAM\RolePermission\RolePermissionCreateRequest;
use App\Http\Requests\IAM\RolePermission\RolePermissionUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class RolePermissionController extends Controller
{
    public function __construct(
        public RolePermissionIndexApplication $rolePermissionIndexApplication,
        public RolePermissionCrudApplication $rolePermissionCrudApplication,
        public PermissionService $permissionService,
        public RoleService $roleService,
    ) {
    }

    /**
     * Menampilkan halaman semua data
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request): Response
    {
        return Inertia::render('RolePermissions', [
            'data' => $this->rolePermissionIndexApplication->fetch($request),
        ]);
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
    public function show($id): Response
    {
        $id = (int) $id;

        return Inertia::render('RolePermissions/Detail', [
            'id' => $id,
            'data' => $this->rolePermissionCrudApplication->showRolePermissionsById($id)
        ]);
    }

    /**
     * Menampilkan halaman ubah data
     *
     * @param int $id
     * @return Response
     */
    public function edit($id): Response
    {
        return Inertia::render('RolePermissions/FormRolePermission', [
            'isUpdate' => true,
            'data' => $this->rolePermissionCrudApplication->editRolePermissionsById((int) $id),
            'permissions' => $this->rolePermissionCrudApplication->withGroupingTitle()
        ]);
    }

    /**
     * Aksi simpan data baru
     *
     * @param RolePermissionCreateRequest $request
     * @return Redirector|RedirectResponse
     */
    public function store(RolePermissionCreateRequest $request): Redirector|RedirectResponse
    {
        $this->rolePermissionCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/role-permissions', 'Berhasil menyimpan data role baru');
    }

    /**
     * Aksi simpan perubahan data
     *
     * @param int $id
     * @param RolePermissionUpdateRequest $request
     * @return Redirector|RedirectResponse
     */
    public function update($id, RolePermissionUpdateRequest $request): Redirector|RedirectResponse
    {
        $this->rolePermissionCrudApplication->update((int) $id, $request);

        return ApplicationLayer::responseSuccess('/role-permissions', 'Berhasil menyimpan perubahan data role');
    }

    /**
     * Aksi menghapus data
     *
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function delete($id): Redirector|RedirectResponse
    {
        $this->rolePermissionCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess('/role-permissions', 'Berhasil menghapus data role');
    }
}
