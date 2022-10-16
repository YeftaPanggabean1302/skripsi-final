<?php

namespace Database\Seeders;

use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use Illuminate\Database\Seeder;

class TestNotificationSettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        NotificationSetting::withoutEvents(function () {
            // NotificationSetting::factory(20)->create();

            NotificationSetting::create([
                'module' => ModuleName::PROPOSAL,
                'subject' => 'Test Notification via Email',
                'body' => '<p>Dear, {{user}}</p>',
                'is_whatsapp' => false,
                'is_email' => true,
                'is_active' => true,
                'to_id' => null,
                'cc' => 'cc1@admin.com,cc2@admin.com',
                'bcc' => 'bcc1@admin.com',
                'created_at' => now(),
                'created_by' => 1,
                'updated_at' => now(),
                'updated_by' => 1,
            ]);
        });

    }
}
