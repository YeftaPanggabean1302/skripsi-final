<?php

namespace App\Domain\IAM\Services;

use App\Domain\IAM\Models\Role;
use App\Shareds\BaseService;

class RoleService extends BaseService
{
    public $with = [
        'permissions'
    ];

    public function __construct(Role $role)
    {
        parent::__construct($role);
    }
}
