<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\Role;
use Illuminate\Http\Request;

class RolePermissionCrudApplication
{
    public function __construct(public Role $role)
    {
    }

    public function create(Request $request)
    {
        //
    }

    public function update(int $id, Request $request)
    {
        //
    }

    public function delete(int $id)
    {
        //
    }
}
