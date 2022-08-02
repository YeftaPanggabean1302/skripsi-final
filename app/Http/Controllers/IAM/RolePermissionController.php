<?php

namespace App\Http\Controllers\IAM;

use App\Domain\IAM\Applications\RolePermissionCrudApplication;
use App\Domain\IAM\Applications\RolePermissionIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\IAM\Role\RoleCreateRequest;
use App\Http\Requests\IAM\Role\RoleUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RolePermissionController extends Controller
{
    public function __construct(
        public RolePermissionIndexApplication $rolePermissionIndexApplication,
        public RolePermissionCrudApplication $rolePermissionCrudApplication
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

        return Inertia::render('RolePermission', $props);
    }

    /**
     * Menampilkan halaman tambah data
     *
     * @return Response
     */
    public function create(): Response
    {
        // TODO: permissions
        return Inertia::render('RolePermission/FormRolePermission');
    }

    /**
     * Menampilkan halaman detail data
     *
     * @param int $id
     * @return Response
     */
    // public function show(int $id): Response
    // {
    //     $role = $this->roleCrudApplication->find($id);

    //     return Inertia::render('Roles/Detail', [
    //         'data' => $role
    //     ]);
    // }

    /**
     * Menampilkan halaman ubah data
     *
     * @param int $id
     * @return Response
     */
    // public function edit(int $id): Response
    // {
    //     $role = $this->roleCrudApplication->find($id);

    //     return Inertia::render('Roles/FormRole', [
    //         'id' => $id,
    //         'isUpdate' => true,
    //         'data' => $role
    //     ]);
    // }

    /**
     * Aksi simpan data baru
     *
     * @param RoleCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    // public function store(RoleCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    // {
    //     $this->roleCrudApplication->create($request);

    //     return ApplicationLayer::responseSuccess('/roles', 'Berhasil menyimpan data role baru');
    // }

    /**
     * Aksi simpan perubahan data
     *
     * @param int $id
     * @param RoleUpdateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    // public function update(int $id, RoleUpdateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    // {
    //     $this->roleCrudApplication->update($id, $request);

    //     return ApplicationLayer::responseSuccess('/roles', 'Berhasil menyimpan perubahan data role');
    // }

    /**
     * Aksi menghapus data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    // public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    // {
    //     $this->roleCrudApplication->delete($id);

    //     return ApplicationLayer::responseSuccess('/roles', 'Berhasil menghapus data role');
    // }
}
