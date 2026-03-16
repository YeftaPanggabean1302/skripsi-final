<?php

namespace App\Http\Controllers\TJSL\UserManagement;

use App\Domain\Common\Models\MaxFlowUser;
use App\Domain\IAM\Models\Permission;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class IndexController extends Controller
{

    public function index(Request $request)
    {
        // Get All Role List
        $roles = Role::all();

        return Inertia::render('TJSL/UserManagement/Users/Index', [
            'active' => 'user-management',
            'roles' => $roles,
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

        return [
            'data' => $data
        ];
    }

    public function usersList(Request $request)
    {
        $query = User::query()
            ->select(
                'users.id',
                'users.name',
                'users.email',
                'roles.name as role',
                'users.created_at',
                'users.updated_at',
                'users.is_active',
                DB::raw("CASE WHEN users.is_active = 1 THEN 'Aktif' ELSE 'Non-Aktif' END as status")
            )
            ->leftJoin('roles', 'users.role_id', '=', 'roles.id');

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('users.name', 'like', "%$search%")
                    ->orWhere('users.email', 'like', "%$search%");
            });
        }

        // If Custom Filter Exist
        if ($request->has('custom') && !empty($request->input('custom'))) {
            $custom = $request->input('custom');
            $query->where(function ($q) use ($custom) {
                $q->where('users.role_id', $custom);
            });
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('users.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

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
        $roleName = $request->input('form.peran', null);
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
                $role->updated_at = now();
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

        return redirect()->route("tjsl.users-management.roles.index")->with('success', 'Data updated successfully.');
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
            'form.peran' => 'required|string|max:255',
            'permissions' => 'array',
            'permissions.*' => 'string'
        ]);

        $roleName = $request->input('form.peran');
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

            return redirect()->route("tjsl.users-management.roles.index")->with('success', 'Data created successfully.');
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

            return redirect()->route("tjsl.users-management.roles.index")->with('success', 'Data deleted successfully.');
        } catch (\Exception $e) {
            Log::error("Failed to delete role ID {$id}: " . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Failed to delete role.']);
        }
    }

    public function userCreate()
    {
        // Get role list from config
        $roleList = Role::query()
            ->select('id', 'name')
            ->get()
            ->map(function ($role) {
                return [
                    'value' => $role->id,
                    'label' => $role->name,
                ];
            });

        // Get beneficiary list for LPB role
        $beneficiaryList = \App\Domain\MasterData\Models\Beneficiary::query()
            ->select('id', 'company_name')
            ->orderBy('company_name')
            ->get()
            ->map(function ($b) {
                return [
                    'value' => $b->id,
                    'label' => $b->company_name,
                ];
            });

        // Get status list
        $statusList = [
            [
                'value' => true,
                'label' => 'Aktif',
            ],
            [
                'value' => false,
                'label' => 'Non Aktif',
            ],
        ];

        return Inertia::render('TJSL/UserManagement/Users/Create', [
            'roleList'        => $roleList,
            'statusList'      => $statusList,
            'beneficiaryList' => $beneficiaryList,
        ]);
    }

    public function userStore(Request $request)
    {
        try {

            $request->validate([
                'form.email'          => 'required|email|max:255',
                'form.username'       => 'required|string|max:255',
                'form.nama'          => 'required|string|max:255',
                'form.divisi'        => 'nullable|string|max:255',
                'form.nomor_telepon' => 'nullable|string|max:30',
                'form.nomor_whatsapp'=> 'nullable|string|max:30',
                'form.peran'         => 'required',
                'form.status'        => 'required|string|in:true,false',
                'form.posisi'        => 'nullable|string',
                'form.password'      => 'required|string|min:6',
            ]);

            $user = User::create([
                'email'          => $request->input('form.email'),
                'username'       => $request->input('form.username'),
                'name'           => $request->input('form.nama'),
                'division'       => $request->input('form.divisi'),
                'phone_numbers'  => $request->input('form.nomor_telepon'),
                'whatsapp_number'=> $request->input('form.nomor_whatsapp'),
                'role_id'        => $request->input('form.peran'),
                'is_active'      => $request->input('form.status'),
                'posisi'         => $request->input('form.posisi'),
                'beneficiary_id' => $request->input('form.beneficiary_id') ?: null,
                'password'       => bcrypt($request->input('form.password')),
            ]);

            return redirect()->route("tjsl.users-management.index")->with('success', 'Data created successfully.');
        } catch (\Exception $e) {
            Log::error("Failed to create user: " . $e->getMessage());
            return redirect()->back()->with(['error' => 'Failed to create user.']);
        }
    }

    public function getMaxflowUser(Request $request)
    {
        $q = $request->query('q');

        // Fallback to MaxFlowUser if not found in User
        $findUser = MaxFlowUser::where('Email', $q)->first();

        if (empty($findUser)) return;

        // Check local User first
        $user = User::where('email', $q)->first();

        if ($user) {
            return [
                'name' => $findUser->Employee_Name ?? '',
                'email' => $user->email ?? '',
                'divisi' => $findUser->positions->masterPosition->Section ?? '',
                'nomor_telepon' => $findUser->Param9 ?? '',
                'username' => $user->username ?? '',
                'position' => $findUser->positions->masterPosition->Position_Name ?? '',
            ];
        }

        return [
            'name' => $findUser->Employee_Name ?? '',
            'email' => $findUser->Email ?? '',
            'divisi' =>  $findUser->positions->masterPosition->Section ?? '',
            'nomor_telepon' => $findUser->Param9 ?? '',
            'username' => explode('@', $findUser->Email)[0],
            'position' => $findUser->positions->masterPosition->Position_Name ?? '',
        ];
    }

    public function userDetail($id)
    {
        $user = User::findOrFail($id);

        // Make is_active into string Aktif or Non Aktif
        $user->status = $user->is_active ? 'Aktif' : 'Non Aktif';

        return Inertia::render('TJSL/UserManagement/Users/Detail', [
            'details' => $user,
        ]);
    }

    public function userEdit($id)
    {
        $user = User::findOrFail($id);

        $roleList = Role::query()
            ->select('id', 'name')
            ->get()
            ->map(function ($role) {
                return [
                    'value' => $role->id,
                    'label' => $role->name,
                ];
            });

        $statusList = [
            [
                'value' => true,
                'label' => 'Aktif',
            ],
            [
                'value' => false,
                'label' => 'Non Aktif',
            ],
        ];

        // Get beneficiary list for LPB role
        $beneficiaryList = \App\Domain\MasterData\Models\Beneficiary::query()
            ->select('id', 'company_name')
            ->orderBy('company_name')
            ->get()
            ->map(function ($b) {
                return [
                    'value' => $b->id,
                    'label' => $b->company_name,
                ];
            });

        return Inertia::render('TJSL/UserManagement/Users/Edit', [
            'detail'          => $user,
            'roleList'        => $roleList,
            'statusList'      => $statusList,
            'beneficiaryList' => $beneficiaryList,
        ]);
    }

    public function userUpdate($id, Request $request)
    {
        // Validate the request
        try {
            $request->validate([
                'form.email'           => 'required|email|max:255',
                'form.username'        => 'required|string|max:255',
                'form.nama'           => 'required|string|max:255',
                'form.division'       => 'nullable|string|max:255',
                'form.nomor_telepon'  => 'nullable|string|max:30',
                'form.nomor_whatsapp' => 'nullable|string|max:30',
                'form.peran'          => 'required',
                'form.status'         => 'required|string|in:true,false',
                'form.posisi'         => 'nullable|string',
                'form.password'       => 'nullable|string|min:6',
            ]);

            $user = User::findOrFail($id);

            $user->email = $request->input('form.email');
            $user->username = $request->input('form.username');
            $user->name = $request->input('form.nama');
            $user->division = $request->input('form.division');
            $user->phone_numbers = $request->input('form.phone_numbers');
            $user->whatsapp_number = $request->input('form.whatsapp_number');
            $user->role_id         = $request->input('form.peran');
            $user->is_active       = $request->input('form.status') === 'true' ? true : false;
            $user->posisi          = $request->input('form.posisi');
            $user->beneficiary_id  = $request->input('form.beneficiary_id') ?: null;

            if ($request->filled('form.password')) {
                $user->password = bcrypt($request->input('form.password'));
            }

            $user->save();

            return redirect()->route("tjsl.users-management.index")->with('success', 'Data updated successfully.');
        } catch (\Exception $e) {
            Log::error("Failed to update user: " . $e->getMessage());
            return redirect()->back()->with(['error' => 'Failed to update user.']);
        }
    }
}
