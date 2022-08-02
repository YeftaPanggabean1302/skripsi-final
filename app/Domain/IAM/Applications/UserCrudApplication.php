<?php

namespace App\Domain\IAM\Applications;

use Adldap\Models\Model;
use App\Domain\IAM\Models\User;
use App\Domain\IAM\Services\UserService;
use App\Http\Requests\IAM\User\UserCreateRequest;
use App\Http\Requests\IAM\User\UserUpdateRequest;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Hash;

class UserCrudApplication
{
    public function __construct(protected UserService $userService)
    {
    }

    /**
     * Fungsi ini untuk mendapatkan detail pnegguna berdasarkan ID
     *
     * @param int $id
     * @return User
     */
    public function find(int $id): User
    {
        return $this->userService->findById($id);
    }

    /**
     * Fungsi ini untuk mendapatkan semua data pengguna
     *
     * @return Collection
     */
    public function getAll(): Collection
    {
        return $this->userService->findAll();
    }

    /**
     * Fungsi ini menyimpan data pengguna baru
     *
     * @param UserCreateRequest $request
     * @return void
     */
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

    /**
     * Fungsi ini untuk mengupdate data pengguna
     *
     * @param int $id
     * @param UserUpdateRequest $request
     * @return void
     */
    public function update(int $id, UserUpdateRequest $request): void
    {
        $user = $this->find($id);
        $dataUpdate = $request->toArray();
        if ($dataUpdate['password']) {
            $dataUpdate['password'] = Hash::make($request->password);
        }

        $user->fill([...$dataUpdate, 'role_id' => $request->roleId]);
        $this->userService->update($user);
    }

    /**
     * Fungsi ini untuk menghapus data pengguna
     *
     * @param [type] $id
     * @return void
     */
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
     * @param int|null $userId
     * @return void
     */
    public function ldapSync(int|null $userId = null): void
    {
        if ($userId) {
            $user = $this->find($userId);
            if (
                $user &&
                $findUser = $this->userService->ldapGetByUsername($user->username, ['cn', 'mail', 'description'])->first()
            ) {
                $this->ldapSyncSingle($user, $findUser);
            }
        } else {
            $this->ldapSyncAll();
        }

    }

    /**
     * Logic cek perubahan pada column user & di simpan jika ada perubahan
     *
     * @param User $user
     * @param Model $ldap
     * @return void
     */
    private function ldapSyncSingle(User $user, Model $ldap): void
    {
        $user->name = $ldap->cn[0] ?? null;
        $user->email = $ldap->mail[0] ?? null;
        $user->division = $ldap->description[0] ?? null;
        if ($user->isDirty()) {
            $user->save();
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
                $this->ldapSyncSingle($user, $findUser);
            }
        });
    }
}
