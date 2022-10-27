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

        if (config('smi.ldap_search')) {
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
        $results = [];
        if (config('smi.ldap_search')) {
            $user = $this->userService->ldapGetByUsername($username, ['cn', 'mail', 'description', 'mobile'])->first();
            $phone_numbers = isset($user->mobile[0]) || !empty($user->mobile[0]) ? explode(',', $user->mobile[0]) : null;

            $results = [
                'name' => $user->cn[0] ?? null,
                'email' => $user->mail[0] ?? null,
                'division' => $user->description[0] ?? null,
                'phone_numbers' => count($phone_numbers) > 0
                    ? collect($phone_numbers)->map(fn ($item) => trim($item))->implode(',')
                    : null,
            ];
        }

        return $results;
    }

    /**
     * Sync LDAP single data or all data to database
     *
     * @param int|null $userId
     * @return void
     */
    public function ldapSync(int|null $userId = null): void
    {
        if (config('smi.ldap_search')) {
            if ($userId) {
                $user = $this->userService->findById($userId);
                if (
                    $user &&
                    $findUser = $this->userService->ldapGetByUsername($user->username, ['cn', 'mail', 'description', 'mobile'])->first()
                ) {
                    $this->userService->ldapSyncSingle($user, $findUser);
                }
            } else {
                $this->userService->ldapSyncAll();
            }
        }
    }
}
