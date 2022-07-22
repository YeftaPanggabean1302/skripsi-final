<?php

namespace App\Domain\IAM\Applications;

use Adldap\Laravel\Facades\Adldap;
use App\Domain\IAM\Models\User;
use App\Domain\IAM\Services\UserService;
use App\Http\Requests\IAM\User\UserCreateRequest;
use App\Http\Requests\IAM\User\UserUpdateRequest;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserCrudApplication
{

    public UserService $userService;

    public function __construct(UserService $userService)
    {
        $this->userService = $userService;
    }

    public function find($id): User
    {
        return $this->userService->findById($id);
    }

    public function getAll(): Collection
    {
        return $this->userService->findAll();
    }

    public function create(UserCreateRequest $request): void
    {
        $user = new User();
        $request->password = Hash::make($request->newPassword);
        $user->fill([...$request->toArray(), 'role_id' => $request->roleId]);
        $this->userService->create($user);
    }

    public function update($id, UserUpdateRequest $request): void
    {
        $user = $this->find($id);
        $dataUpdate = $request->toArray();
        if ($dataUpdate['password']) {
            $dataUpdate['password'] = Hash::make($request->password);
        }

        $user->fill([...$dataUpdate, 'role_id' => $request->roleId]);
        $this->userService->update($user);
    }

    public function delete($id): void
    {
        $this->userService->delete($id);
    }

    public function searchLdapUsers(string $keyword)
    {
        $filtered = ['samaccountname', 'cn'];
        $users = $this->userService->ldapSearchByUsername($keyword, $filtered);

        $results = [];
        for ($i = 0; $i < $users->count(); $i++) {
            for ($j = 0; $j < count($filtered); $j++) {
                $results[$i][$filtered[$j]] = $users[$i][$filtered[$j]][0];
            }
        }

        return $results;
    }
}
