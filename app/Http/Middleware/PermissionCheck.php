<?php

namespace App\Http\Middleware;

use App\Exceptions\ForbiddenException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class PermissionCheck
{
    /**
     * Handle an incoming request.
     *
     * @param Request $request
     * @param \Closure $next
     * @param string $permissionKey
     * @return void|\Illuminate\Http\Response|\Illuminate\Http\RedirectResponse
     * @throws ForbiddenException
     */
    public function handle(Request $request, \Closure $next, string $permissionKey)
    {
        $permissionsArray = explode('|', $permissionKey);
        $user = Auth::user();
        $permissions = $user->role->permissions;
        $permissionKeys = collect($permissions)->map(function ($permission) {
            return $permission['key'];
        })->toArray();

        foreach ($permissionsArray as $item) {
            if (in_array($item, $permissionKeys)) {
                return $next($request);
            }

            throw new ForbiddenException("Cannot get in");
        }
    }
}
