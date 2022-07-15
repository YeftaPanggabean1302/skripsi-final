<?php

namespace App\Domain\IAM\Services;

use App\Domain\IAM\Models\User;
use App\Shareds\BaseService;

class UserService extends BaseService
{
    protected $with = ['role'];

    public function __construct(User $user)
    {
        parent::__construct($user);
    }
}
