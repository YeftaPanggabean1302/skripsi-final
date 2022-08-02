<?php

namespace App\Domain\IAM\Services;

use App\Domain\IAM\Models\Permission;
use App\Shareds\BaseService;

class PermissionService extends BaseService
{
    public function __construct(Permission $permission)
    {
        parent::__construct($permission);
    }
}
