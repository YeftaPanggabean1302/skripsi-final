<?php

namespace App\Http\Controllers\TJSL\UserManagement;

use App\Domain\IAM\Models\Permission;
use App\Domain\IAM\Models\Role;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;
use App\Http\Requests\IAM\RolePermission\RolePermissionUpdateRequest;

class IndexController extends Controller
{

    public function index(Request $request)
    {
        return Inertia::render('TJSL/UserManagement/Users/Index', [
            'active' => 'user-management',
        ]);
    }

    public function rolesIndex(Request $request)
    {
        return Inertia::render('TJSL/UserManagement/Roles/Index', [
            'active' => 'user-managemaent',
        ]);
    }

    public function rolesList(Request $request)
    {
        $query = Role::query()
            ->select(
                'roles.id',
                'roles.name',
            );

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('roles.name', 'like', "%$search%");
            });
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('roles.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        // Add index number to each item
        $data->getCollection()->transform(function ($item, $key) use ($data) {
            $item->index = $data->firstItem() + $key;
            return $item;
        });

        return [
            'data' => $data
        ];
    }

    public function rolesDetail(Request $request, $id)
    {
        $role = Role::with('permissions')->findOrFail($id);

        return Inertia::render('TJSL/UserManagement/Roles/Detail', [
            'role' => $role,
            'details' => [
                'id' => $role->id,
                'role' => $role->name,
                // Send permissions as array
                'permissions' => $role->permissions->pluck('name')->toArray(),
            ],
        ]);
    }

    public function rolesEdit($id)
    {
        $role = Role::with('permissions')->findOrFail($id);

        // Get permission list from config
        $permissionList = config('permission-list');

        // Get current permissions for the role
        $selectedPermissions = $role->permissions->pluck('key')->toArray();

        return Inertia::render('TJSL/UserManagement/Roles/Edit', [
            'role' => $role,
            'permissionList' => $permissionList,
            'selectedPermissions' => $selectedPermissions,
        ]);
    }

    public function rolesUpdate($id, Request $request)
    {
        $roleId = $id;
        $permissionList = $request->input('permissions', []);

        $role = Role::findOrFail($roleId);

        if (empty($role)) {
            Log::error("Role with ID {$roleId} not found.");
            return redirect()->back()->withErrors(['error' => 'Role not found.']);
        }

        // Get current permissions
        $currentPermissions = $role->permissions->pluck('key')->toArray();

        // Determine which permissions to add and which to remove
        $permissionsToAdd = array_diff($permissionList, $currentPermissions);
        $permissionsToRemove = array_diff($currentPermissions, $permissionList);

        // Update role permissions with try and catch for error handling
        try {

            if (!empty($permissionsToAdd)) {
                $listIds = Permission::whereIn('key', $permissionsToAdd)->get()->pluck('id')->toArray();
                $role->permissions()->syncWithoutDetaching($listIds);
            }

            // Get the list of key on permission
            if (!empty($permissionsToRemove)) {
                $listIds = Permission::whereIn('key', $permissionsToRemove)->get()->pluck('id')->toArray();
                $role->permissions()->detach($listIds);
            }
        } catch (\Exception $e) {
            Log::error("Failed to update permissions for role ID {$roleId}: " . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Failed to update role permissions.']);
        }

        return redirect()->route("tjsl.users-management.roles.index")->with('success', 'Role updated successfully.');
    }

    public function rolesCreate(Request $request)
    {
        // Get permission list from config
        $permissionList = config('permission-list');
        return Inertia::render('TJSL/UserManagement/Roles/Create', [
            'permissionList' => $permissionList,
        ]);
    }

    public function rolesStore(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:roles,name',
            'permissions' => 'array',
            'permissions.*' => 'string'
        ]);

        try {
            // Create the role
            $role = Role::create([
                'name' => $request->input('name'),
            ]);

            // Attach permissions if any
            $permissions = $request->input('permissions', []);
            if (!empty($permissions)) {
                $permissionIds = Permission::whereIn('key', $permissions)->pluck('id')->toArray();
                $role->permissions()->sync($permissionIds);
            }

            return redirect()->route("tjsl.users-management.roles.index")->with('success', 'Role created successfully.');
        } catch (\Exception $e) {
            Log::error("Failed to create role: " . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Failed to create role.']);
        }
    }
}
