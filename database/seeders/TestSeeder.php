<?php

namespace Database\Seeders;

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
            TestSupportDocumentSeeder::class,
            TestBeneficiarySeeder::class,
            TestBeneficiaryDocumentSeeder::class,
            TestProposalSeeder::class,
            // TODO: dimatikan karna seeder ini error krn kolom value tidak sesuai tipe
            // TestDistributionMemoSeeder::class,
        ]);
    }
}
