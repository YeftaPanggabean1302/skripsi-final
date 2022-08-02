<?php

namespace App\Domain\IAM\Services;

use App\Domain\IAM\Models\RolePermission;
use App\Shareds\BaseService;

class RolePermissionService extends BaseService
{
    protected $with = [
        'role',
        'permission'
    ];

    public function __construct(RolePermission $rolePermission)
    {
        parent::__construct($rolePermission);
    }
}
