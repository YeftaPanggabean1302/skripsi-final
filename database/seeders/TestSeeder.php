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
            UpdateRolePermissionSeeder::class,
            UserSeeder::class,
            PrivateUserSeeder::class,
            LocationSeeder::class,

            TestUserSeeder::class,
            TestSectorSeeder::class,
            TestTemplateFormSeeder::class,
            TestSupportDocumentSeeder::class,
            TestBeneficiarySeeder::class,
            TestBeneficiaryDocumentSeeder::class,
            TestStakeholderSeeder::class,

            TestProposalSeeder::class,
            TestDistributionMemoSeeder::class,
            TestDraftPksSeeder::class,
            TestLegalReviewSubmissionSeeder::class,
            TestLegalReviewSeeder::class,
            TestPksSeeder::class,
        ]);
    }
}
