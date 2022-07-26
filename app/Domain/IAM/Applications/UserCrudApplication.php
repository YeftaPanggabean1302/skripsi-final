<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\User;
use App\Domain\IAM\Services\UserService;
use App\Http\Requests\IAM\User\UserCreateRequest;
use App\Http\Requests\IAM\User\UserUpdateRequest;
use Illuminate\Database\Eloquent\Collection;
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
        $user->fill([
            ...$request->toArray(),
            'role_id' => $request->roleId,
            'is_active' => $request->isActive,
        ]);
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

    /**
     * Pencarian data LDAP users berdasarkan username
     *
     * @param string $keyword
     * @return array
     */
    public function searchLdapUsers(string $keyword): array
    {
        $results = [];
        $filtered = ['samaccountname', 'cn'];
        $users = $this->userService->ldapSearchByUsername($keyword, $filtered)->get();

        if ($users->count() > 0) {
            $results = $users->map(function ($user) {
                $name = $user->cn[0] ?? '';
                $username = $user->samaccountname[0] ?? '';

                return [
                    'label' => $name . ' - ' . $username,
                    'value' => $username,
                ];
            })->filter()->toArray();
        }

        return $results;
    }

    /**
     * Mendapatkan detail LDAP user berdasarkan username
     *
     * @param string $username
     * @return array
     */
    public function getLdapByUsername(string $username): array
    {
        $user = $this->userService->ldapGetByUsername($username, ['cn', 'mail', 'description'])->first();

        return [
            'name' => $user->cn[0] ?? null,
            'email' => $user->mail[0] ?? null,
            'division' => $user->description[0] ?? null
        ];
    }

    /**
     * Sync LDAP single data or all data to database
     *
     * @param integer|null|null $id
     * @return void
     */
    public function ldapSync(int|null $id = null): void
    {
        if ($id) {
            // single sync
        } else {
            $this->ldapSyncAll();
        }

    }

    /**
     * Logic untuk cek data perubahan dan update
     *
     * @return void
     */
    private function ldapSyncAll(): void
    {
        $this->getAll()->each(function (User $user) {
            if ($findUser = $this->userService->ldapGetByUsername($user->username, ['cn', 'mail', 'description'])->first()) {
                $user->name = $findUser->cn[0] ?? null;
                $user->email = $findUser->mail[0] ?? null;
                $user->division = $findUser->description[0] ?? null;
                if ($user->isDirty()) {
                    $user->save();
                }
            }
        });
    }
}
