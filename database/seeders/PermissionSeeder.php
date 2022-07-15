<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\Permission;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        foreach (config('permission-list') as $permissions) {
            foreach ($permissions as $permission) {
                Permission::updateOrCreate([
                    'name' => Str::headline($permission),
                    'key' => $permission,
                ]);
            }
        }
    }
}
