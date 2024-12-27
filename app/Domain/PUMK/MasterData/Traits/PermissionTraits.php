<?php

namespace App\Domain\PUMK\MasterData\Traits;

use Illuminate\Support\Facades\Auth;

trait PermissionTraits
{
    public function checkPermission($permissionKey)
    {
        $user = Auth::user();
        $role = $user->role;
        $permissions = $role->permissions->pluck('key')->toArray();

        return (in_array($permissionKey, $permissions));
    }
}
