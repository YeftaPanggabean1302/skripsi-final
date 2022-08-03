<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Services\UserService;

class UserLdapApplication
{
    public function __construct(private UserService $userService)
    {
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
            $user = $this->userService->findById($userId);
            if (
                $user &&
                $findUser = $this->userService->ldapGetByUsername($user->username, ['cn', 'mail', 'description'])->first()
            ) {
                $this->userService->ldapSyncSingle($user, $findUser);
            }
        } else {
            $this->userService->ldapSyncAll();
        }
    }
}
