<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DevSeeder extends Seeder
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
            TestHeadcountSeeder::class,
            TestSectorSeeder::class,
            TestTemplateFormSeeder::class,
            TestSupportDocumentSeeder::class,
            TestBeneficiarySeeder::class,
            TestBeneficiaryDocumentSeeder::class,
            TestStakeholderSeeder::class,
            TestNotificationSettingToWhatsappSeeder::class,
            TestNotificationSettingToMailSeeder::class,
            TestReminderSeeder::class,

            TestProposalSeeder::class,
            TestDistributionMemoSeeder::class,
            TestFpkkSeeder::class,
            TestDraftPksSeeder::class,
            TestLegalReviewSubmissionSeeder::class,
            TestLegalReviewSeeder::class,
            TestPksSeeder::class,
            TestSpmSeeder::class,
        ]);
    }
}
