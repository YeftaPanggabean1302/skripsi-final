<?php

namespace App\Domain\IAM\Services;

use Adldap\Laravel\Facades\Adldap;
use Adldap\Models\Model;
use Adldap\Query\Builder;
use Adldap\Query\Factory;
use App\Domain\IAM\Models\User;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Collection;

class UserService extends BaseService
{
    protected $with = [
        'role'
    ];

    public function __construct(
        private readonly User $user,
        private readonly RoleService $roleService,
    ) {
        parent::__construct($user);
    }

    /**
     * Fungsi ini untuk mendapatkan detail pnegguna berdasarkan ID
     *
     * @param int $role
     * @return Collection
     */
    public function findByRole(int $role): Collection
    {
        return $this->user->where('role_id', $role)->get();
    }

    /**
     * Query LDAP pencarian berdasarkan username
     *
     * @param string $keyword
     * @param array $select
     * @return Builder
     */
    public function ldapSearchByUsername(string $keyword, array $select = ['*']): Builder
    {
        return Adldap::search()->select($select)->where('givenname', 'starts_with', $keyword);
    }

    /**
     * Query LDAP mendapatkan detail user berdasarkan username
     *
     * @param string $username
     * @param array $select
     * @return Builder
     */
    public function ldapGetByUsername(string $username, array $select = ['*']): Builder
    {
        return Adldap::search()->select($select)->where('samaccountname', '=', $username);
    }

    /**
     * Logic cek perubahan pada column user & di simpan jika ada perubahan
     *
     * @param User $user
     * @param Model $ldap
     * @return void
     */
    public function ldapSyncSingle(User $user, Model $ldap): void
    {
        $user->name = $ldap->cn[0] ?? null;
        $user->email = $ldap->mail[0] ?? null;
        $user->division = $ldap->description[0] ?? null;

        $phone_numbers = isset($ldap->mobile[0]) || !empty($ldap->mobile[0]) ? explode(',', $ldap->mobile[0]) : null;
        $user->phone_numbers = count($phone_numbers) > 0 ? collect($phone_numbers)->map(fn ($item) => trim($item))->implode(',') : null;

        if ($user->isDirty()) {
            $user->save();
        }
    }

    /**
     * Logic untuk cek data perubahan dan update
     *
     * @return void
     */
    public function ldapSyncAll(): void
    {
        $this->findAll()->each(function (User $user) {
            if ($findUser = $this->ldapGetByUsername($user->username, ['cn', 'mail', 'description', 'mobile'])->first()) {
                $this->ldapSyncSingle($user, $findUser);
            }
        });
    }

    /**
     * Get users by role name
     *
     * @param string $role_name
     * @return \Illuminate\Database\Eloquent\Builder|User
     */
    public function getUsersByRoleName(string $role_name): \Illuminate\Database\Eloquent\Builder|User
    {
        $role = $this->roleService->findByName($role_name);

        return $this->user->where('role_id', $role->id);
    }

    /**
     * Get users has priviledge approved
     *
     * @return Collection
     */
    public function getUsersHasPriviledgeApproved(): Collection
    {
        return $this->user->hasPriviledgeApproved()->get(['id', 'name']);
    }
}
