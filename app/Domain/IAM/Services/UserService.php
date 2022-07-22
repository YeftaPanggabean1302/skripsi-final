<?php

namespace App\Domain\IAM\Services;

use Adldap\Laravel\Facades\Adldap;
use App\Domain\IAM\Models\User;
use App\Shareds\BaseService;

class UserService extends BaseService
{
    protected $with = ['role'];

    public function __construct(User $user)
    {
        parent::__construct($user);
    }

    public function ldapSearchByUsername(string $keyword, array $select = ['*'])
    {
        return Adldap::search()->select($select)->where('givenname', 'starts_with', $keyword)->get();
    }
}
