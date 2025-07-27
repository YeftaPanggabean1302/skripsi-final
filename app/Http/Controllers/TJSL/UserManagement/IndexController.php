<?php

namespace App\Http\Controllers\TJSL\UserManagement;

use App\Domain\IAM\Models\Permission;
use App\Domain\IAM\Models\Role;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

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

        // Get Status if the role is used or not for ensure it can be deleted
        $isUsed = $role->users()->exists();

        return Inertia::render('TJSL/UserManagement/Roles/Detail', [
            'role' => $role,
            'details' => [
                'id' => $role->id,
                'role' => $role->name,
                // Send permissions as array
                'permissions' => $role->permissions->pluck('name')->toArray(),
                'isUsed' => $isUsed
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
        $roleName = $request->input('form.roles', null);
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

            // Update role name if provided
            if (!empty($roleName)) {
                $role->name = $roleName;
                $role->save();
            }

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
            'form.roles' => 'required|string|max:255',
            'permissions' => 'array',
            'permissions.*' => 'string'
        ]);

        $roleName = $request->input('form.roles');
        $permissionList = $request->input('permissions', []);

        try {
            // Create the role
            $role = Role::create([
                'name' => $roleName,
                'key' => Str::slug($roleName, '-'), // Make the key is lowercase and separated by -
            ]);

            // Attach permissions if any
            if (!empty($permissionList)) {

                // Get the list of permission IDs based on the keys
                $permissionIds = Permission::whereIn('key', $permissionList)->pluck('id')->toArray();
                $role->permissions()->sync($permissionIds);
            }

            return redirect()->route("tjsl.users-management.roles.index")->with('success', 'Role created successfully.');
        } catch (\Exception $e) {
            Log::error("Failed to create role: " . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Failed to create role.']);
        }
    }

    public function rolesDelete($id)
    {
        $role = Role::find($id);

        if (!$role) {
            Log::error("Role with ID {$id} not found.");
            return redirect()->back()->withErrors(['error' => 'Role not found.']);
        }

        try {

            $role->delete();

            // Detach all permissions associated with the role
            $role->permissions()->detach();

            return redirect()->route("tjsl.users-management.roles.index")->with('success', 'Role deleted successfully.');
        } catch (\Exception $e) {
            Log::error("Failed to delete role ID {$id}: " . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Failed to delete role.']);
        }
    }
}
