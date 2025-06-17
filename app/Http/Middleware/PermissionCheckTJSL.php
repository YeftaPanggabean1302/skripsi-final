<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;


class PermissionCheckTJSL
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure(\Illuminate\Http\Request): (\Illuminate\Http\Response|\Illuminate\Http\RedirectResponse)  $next
     * @return \Illuminate\Http\Response|\Illuminate\Http\RedirectResponse
     */
    public function handle(Request $request, Closure $next, string $permissionKey)
    {
        $permissionsArray = explode('|', $permissionKey);
        $user = Auth::user();
        $permissions = $user->role->permissions;
        $permissionKeys = collect($permissions)->map(function ($permission) {
            return $permission['key'];
        })->toArray();

        // Check if the user has any of the required permissions
        if (array_intersect($permissionsArray, $permissionKeys)) {
            return $next($request);
        }

        abort(403, "Forbidden Access!");
    }
}
