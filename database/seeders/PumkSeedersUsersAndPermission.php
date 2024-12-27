<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class PumkSeedersUsersAndPermission extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $this->call([
            PermissionSeeder::class,
            RoleSeeder::class,
            PumkTestUsers::class
        ]);
    }
}
