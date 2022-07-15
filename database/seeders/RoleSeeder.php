<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\Role;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $roles = ['admin', 'another-role-1', 'another-role-2'];

        foreach ($roles as $role) {
            Role::updateOrCreate([
                'name' => Str::headline($role),
                'key' => $role,
            ]);
        }
    }
}
