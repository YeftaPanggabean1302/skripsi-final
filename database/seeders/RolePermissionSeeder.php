<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\Permission;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\RolePermission;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $role = Role::firstOrCreate(['key' => 'admin']);
        Permission::get()->each(function ($permission) use ($role) {
            RolePermission::updateOrCreate([
                'role_id' => $role->id,
                'permission_id' => $permission->id,
            ]);
        });
    }
}
