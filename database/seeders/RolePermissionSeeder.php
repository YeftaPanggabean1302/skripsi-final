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
        $filename = __DIR__ . '/../dummies/role-permissions.csv';
        $headers = ['module', 'name', 'role_0', 'role_1', 'role_2', 'role_3', 'role_4', 'role_5', 'role_6', 'role_7', 'role_8', 'role_9', 'role_10', 'role_11', 'role_12', 'role_13'];

        $data = csvToArray($headers, $filename, ',');
        $roles = Role::get();
        $permissions = Permission::get();

        $arrays = [];
        foreach ($permissions as $permission) {
            foreach ($roles as $index => $role) {
                if ($role->name === 'Super Admin') {
                    $arrays[] = [
                        'role_id' => $role->id,
                        'permission_id' => $permission->id,
                    ];
                }

                foreach ($data as $item) {
                    if ($item['name'] == $permission->name && isset($item["role_{$index}"]) && $item["role_{$index}"] == $role->name) {
                        $arrays[] = [
                            'role_id' => $role->id,
                            'permission_id' => $permission->id,
                        ];
                    }
                }
            }
        }

        foreach (collect($arrays)->chunk(50) as $items) {
            $items->each(function ($item) {
                RolePermission::updateOrCreate($item);
            });
        }
    }
}
