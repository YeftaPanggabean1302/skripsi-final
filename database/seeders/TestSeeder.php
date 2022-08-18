<?php

namespace Database\Seeders;

use Database\Factories\BeneficiaryFactory;
use Illuminate\Database\Seeder;

class TestSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $this->call([
            RoleSeeder::class,
            PermissionSeeder::class,
            RolePermissionSeeder::class,
            UserSeeder::class,

            TestUserSeeder::class,
            PrivateUserSeeder::class,
            LocationSeeder::class,
            TestSectorSeeder::class,
            TestTemplateFormSeeder::class,
            SupportDocumentSeeder::class,
            BeneficiarySeeder::class
        ]);
    }
}
