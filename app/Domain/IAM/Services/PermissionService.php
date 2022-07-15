<?php

namespace App\Domain\IAM\Services;

use App\Domain\IAM\Models\Permission;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Collection;

class PermissionService extends BaseService
{
    public function __construct(Permission $permission)
    {
        parent::__construct($permission);
    }

    public function findByKeys(array $keys): Collection {
        return $this->model->whereIn('key', $keys)->get();
    }
}
