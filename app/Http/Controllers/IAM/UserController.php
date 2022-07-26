<?php

namespace App\Http\Controllers\IAM;

use App\Domain\IAM\Applications\RoleCrudApplication;
use App\Http\Controllers\Controller;
use App\Domain\IAM\Applications\UserCrudApplication;
use App\Domain\IAM\Applications\UserIndexApplication;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Http\Requests\IAM\User\UserCreateRequest;
use App\Http\Requests\IAM\User\UserUpdateRequest;
use App\Shareds\ApplicationLayer;

class UserController extends Controller
{
    public function __construct(
        private UserCrudApplication $userCrudApplication,
        private RoleCrudApplication $roleCrudApplication,
        private UserIndexApplication $userIndexApplication,
    ) {}

    public function indexPage(Request $request)
    {
        $users = $this->userIndexApplication->fetch($request);
        $props =  [
            'data' => $users,
            'roles' => $this->roleCrudApplication->getAll(),
            'role_options' => $this->roleCrudApplication->getOptions()
        ];
        return Inertia::render('Users', $props);
    }

    public function createPage()
    {
        $roles = $this->roleCrudApplication->getAll();
        return Inertia::render('Users/FormUser', [
            'roles' => $roles
        ]);
    }

    public function detailPage($id)
    {
        $data = $this->userCrudApplication->find($id);
        return Inertia::render('Users/Detail', [
            'data' => $data
        ]);
    }

    public function editPage($id)
    {
        $data = $this->userCrudApplication->find($id);
        $roles = $this->roleCrudApplication->getAll();

        return Inertia::render('Users/FormUser', [
            'isUpdate' => true,
            'id' => $id,
            'roles' => $roles,
            'data' => $data->toArray()
        ]);
    }

    public function create(UserCreateRequest $request)
    {
        $this->userCrudApplication->create($request);

        if ($request->has('createmore')) {
            return ApplicationLayer::responseSuccess('/users/create', 'Berhasil membuat data pengguna baru');
        }

        return ApplicationLayer::responseSuccess('/users', 'Berhasil membuat data pengguna baru');
    }

    public function update($id, UserUpdateRequest $request)
    {
        $this->userCrudApplication->update($id, $request);
        return ApplicationLayer::responseSuccess('/users', 'Berhasil memperbaharui data pengguna');
    }

    public function delete($id)
    {
        $this->userCrudApplication->delete($id);
        return ApplicationLayer::responseSuccess('/users', 'Berhasil menghapus data pengguna');
    }

    public function ldapFind($search)
    {
        $users = $this->userCrudApplication->searchLdapUsers($search);

        return response()->json($users);
    }

    public function ldapGet($username)
    {
        $user = $this->userCrudApplication->getLdapByUsername($username);

        return response()->json($user);
    }

    public function syncAll()
    {
        $this->userCrudApplication->ldapSync();

        return ApplicationLayer::responseSuccess('/users', 'Berhasil melakukan sync semua pengguna dari LDAP');
    }

    public function syncSingle($id)
    {
        $this->userCrudApplication->ldapSync($id);

        return ApplicationLayer::responseSuccess('/users', 'Berhasil melakukan sync 1 pengguna dari LDAP');
    }
}
