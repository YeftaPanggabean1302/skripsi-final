<?php

namespace App\Http\Middleware;

use App\Exceptions\ForbiddenException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PermissionCheck
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle(Request $request, \Closure $next, $permissionKey): mixed
    {
        $user = Auth::user();
        $permissions = $user->role->permissions;
        $permissionKeys = collect($permissions)->map(function ($permission) {
            return $permission['key'];
        });

        if (array_search($permissionKey, $permissionKeys->toArray()) !== false) {
            return $next($request);
        } else {
            throw new ForbiddenException("Cannot get in");
        }
    }
}
