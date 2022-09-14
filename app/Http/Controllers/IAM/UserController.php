<?php

namespace App\Http\Controllers\IAM;

use App\Domain\IAM\Applications\UserCrudApplication;
use App\Domain\IAM\Applications\UserIndexApplication;
use App\Domain\IAM\Applications\UserLdapApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\IAM\User\UserCreateRequest;
use App\Http\Requests\IAM\User\UserUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;
use App\Domain\IAM\Services\RoleService;

class UserController extends Controller
{
    public function __construct(
        private readonly UserCrudApplication  $userCrudApplication,
        private readonly UserIndexApplication $userIndexApplication,
        private readonly UserLdapApplication  $userLdapApplication,
        private readonly RoleService          $roleService,
    )
    {
    }

    /**
     * Menampilkan halaman semua data
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request): Response
    {
        dd(auth()->user()->unreadNotifications);
        return Inertia::render('Users', [
            'data' => $this->userIndexApplication->fetch($request),
            'roles' => $this->roleService->findAll(),
            'role_options' => $this->roleService->toSelectOptions()
        ]);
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
        return Inertia::render('Users/Detail', [
            'data' => $this->userCrudApplication->find($id)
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
        return Inertia::render('Users/FormUser', [
            'isUpdate' => true,
            'id' => $id,
            'roles' => $this->roleService->findAll(),
            'data' => $this->userCrudApplication->find($id)
        ]);
    }

    /**
     * Aksi simpan data baru
     *
     * @param UserCreateRequest $request
     * @return Redirector|RedirectResponse
     */
    public function store(UserCreateRequest $request): Redirector|RedirectResponse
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
     * @return Redirector|RedirectResponse
     */
    public function update(int $id, UserUpdateRequest $request): Redirector|RedirectResponse
    {
        $this->userCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess('/users', 'Berhasil memperbaharui data pengguna');
    }

    /**
     * Aksi menghapus data
     *
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function delete(int $id): Redirector|RedirectResponse
    {
        $this->userCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/users', 'Berhasil menghapus data pengguna');
    }

    /**
     * Aksi menyinkron data dari LDAP
     *
     * @return Redirector|RedirectResponse
     */
    public function syncAll(): Redirector|RedirectResponse
    {
        $this->userLdapApplication->ldapSync();

        return ApplicationLayer::responseSuccess('/users', 'Berhasil melakukan sync semua pengguna dari LDAP');
    }

    /**
     * Aksi menyinkron data berdasarkan ID dari LDAP
     *
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function syncSingle(int $id): Redirector|RedirectResponse
    {
        $this->userLdapApplication->ldapSync($id);

        return ApplicationLayer::responseSuccess("/users/{$id}", 'Berhasil melakukan sync 1 pengguna dari LDAP');
    }

    /**
     * Menampatkan respon data LDAP dengan mencari berdasarkan username
     *
     * @param string $search
     * @return JsonResponse
     */
    public function ldapFind(string $search): JsonResponse
    {
        $users = $this->userLdapApplication->searchLdapUsers($search);

        return response()->json($users);
    }

    /**
     * Mendapatkan respon detail keseluruhan pengguna dari LDAP berdasarkan username
     *
     * @param string $username
     * @return JsonResponse
     */
    public function ldapGet(string $username): JsonResponse
    {
        $user = $this->userLdapApplication->getLdapByUsername($username);

        return response()->json($user);
    }
}
