<?php

namespace App\Http\Controllers\IAM;

use App\Domain\IAM\Applications\RolePermissionCrudApplication;
use App\Domain\IAM\Applications\RolePermissionIndexApplication;
use App\Domain\IAM\Services\PermissionService;
use App\Domain\IAM\Services\RoleService;
use App\Http\Controllers\Controller;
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

        return Inertia::render('RolePermission/Index', $props);
    }

    /**
     * Menampilkan halaman tambah data
     *
     * @return Response
     */
    public function create(): Response
    {
        $permissions = $this->permissionService->findAll();

        return Inertia::render('RolePermission/FormRolePermission', [
            'permissions' => $permissions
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
        $role = $this->roleService->findById($id);

        return Inertia::render('RolePermission/Detail', [
            'data' => $role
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
        $role = $this->roleService->findById($id);

        return Inertia::render('RolePermission/FormRolePermission', [
            'id' => $id,
            'isUpdate' => true,
            'data' => $role
        ]);
    }

    /**
     * Aksi simpan data baru
     *
     * @param Request $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(Request $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->rolePermissionCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/roles', 'Berhasil menyimpan data role baru');
    }

    /**
     * Aksi simpan perubahan data
     *
     * @param int $id
     * @param Request $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(int $id, Request $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->rolePermissionCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess('/roles', 'Berhasil menyimpan perubahan data role');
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

        return ApplicationLayer::responseSuccess('/roles', 'Berhasil menghapus data role');
    }
}
