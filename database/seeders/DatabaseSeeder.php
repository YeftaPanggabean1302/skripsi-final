<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        $this->call([
            UpdateRolePermissionSeeder::class,
            UserSeeder::class,
            PrivateUserSeeder::class,
            LocationSeeder::class,

            TestUserSeeder::class,
            TestUserSeeder::class,
            TestSectorSeeder::class,
            TestTemplateFormSeeder::class,
            TestSupportDocumentSeeder::class,
            TestBeneficiarySeeder::class,
            TestBeneficiaryDocumentSeeder::class,
            TestStakeholderSeeder::class,
        ]);
    }
}
