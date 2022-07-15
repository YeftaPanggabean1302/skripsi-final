<?php

namespace App\Http\Middleware;

use App\Domain\IAM\Constants\PermissionConstant;
use App\Exceptions\ForbiddenException;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PermissionCheck
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure(\Illuminate\Http\Request): (\Illuminate\Http\Response|\Illuminate\Http\RedirectResponse)  $next
     * @return \Illuminate\Http\Response|\Illuminate\Http\RedirectResponse
     */
    public function handle(Request $request, Closure $next, $permissionKey)
    {
        $user = Auth::user();
        $permissions = $user->role->permissions;
        $permissionKeys = collect($permissions)->map(function ($permission) {
            return $permission['key'];
        });

        if (array_search(PermissionConstant::FULL_ACCESS, $permissionKeys->toArray())) {
            return $next($request);
        } else if (array_search($permissionKey, $permissionKeys->toArray())) {
            return $next($request);
        } else {
            throw new ForbiddenException("Cannot get in");
        }
    }
}
