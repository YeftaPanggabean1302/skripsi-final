<?php

namespace App\Domain\IAM\Services;

use Adldap\Laravel\Facades\Adldap;
use Adldap\Query\Builder;
use App\Domain\IAM\Models\User;
use App\Shareds\BaseService;

class UserService extends BaseService
{
    protected $with = [
        'role'
    ];

    public function __construct(User $user)
    {
        parent::__construct($user);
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
}
