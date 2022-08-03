<?php

namespace App\Http\Controllers\IAM;

use App\Domain\IAM\Applications\UserCrudApplication;
use App\Domain\IAM\Applications\UserIndexApplication;
use App\Domain\IAM\Applications\UserLdapApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\IAM\User\UserCreateRequest;
use App\Http\Requests\IAM\User\UserUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Domain\IAM\Services\RoleService;

class UserController extends Controller
{
    public function __construct(
        private UserCrudApplication $userCrudApplication,
        private UserIndexApplication $userIndexApplication,
        private UserLdapApplication $userLdapApplication,
        private RoleService $roleService,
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
        $users = $this->userIndexApplication->fetch($request);
        $props =  [
            'data' => $users,
            'roles' => $this->roleService->findAll(),
            'role_options' => $this->roleService->toSelectOptions()
        ];

        return Inertia::render('Users', $props);
    }

    /**
     * Menampilkan halaman tambah data
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('Users/FormUser', [
            'roles' => $this->roleService->findAll()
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
        $data = $this->userCrudApplication->find($id);

        return Inertia::render('Users/Detail', [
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
        $data = $this->userCrudApplication->find($id);

        return Inertia::render('Users/FormUser', [
            'isUpdate' => true,
            'id' => $id,
            'roles' => $this->roleService->findAll(),
            'data' => $data->toArray()
        ]);
    }

    /**
     * Aksi simpan data baru
     *
     * @param UserCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(UserCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->userCrudApplication->create($request);

        if ($request->createmore !== 'false') {
            return ApplicationLayer::responseSuccess('/users/create', 'Berhasil membuat data pengguna baru');
        }

        return ApplicationLayer::responseSuccess('/users', 'Berhasil membuat data pengguna baru');
    }

    /**
     * Aksi simpan perubahan data
     *
     * @param int $id
     * @param UserUpdateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(int $id, UserUpdateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->userCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess('/users', 'Berhasil memperbaharui data pengguna');
    }

    /**
     * Aksi menghapus data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->userCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/users', 'Berhasil menghapus data pengguna');
    }

    /**
     * Aksi menyinkron data dari LDAP
     *
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function syncAll(): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->userLdapApplication->ldapSync();

        return ApplicationLayer::responseSuccess('/users', 'Berhasil melakukan sync semua pengguna dari LDAP');
    }

    /**
     * Aksi menyinkron data berdasarkan ID dari LDAP
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function syncSingle(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->userLdapApplication->ldapSync($id);

        return ApplicationLayer::responseSuccess("/users/{$id}", 'Berhasil melakukan sync 1 pengguna dari LDAP');
    }

    /**
     * Menampatkan respon data LDAP dengan mencari berdasarkan username
     *
     * @param string $search
     * @return \Illuminate\Http\JsonResponse
     */
    public function ldapFind(string $search): \Illuminate\Http\JsonResponse
    {
        $users = $this->userLdapApplication->searchLdapUsers($search);

        return response()->json($users);
    }

    /**
     * Mendapatkan respon detail keseluruhan pengguna dari LDAP berdasarkan username
     *
     * @param string $username
     * @return \Illuminate\Http\JsonResponse
     */
    public function ldapGet(string $username): \Illuminate\Http\JsonResponse
    {
        $user = $this->userLdapApplication->getLdapByUsername($username);

        return response()->json($user);
    }
}
