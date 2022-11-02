<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use Illuminate\Database\Seeder;

class TestNotificationSettingToWhatsappSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        NotificationSetting::withoutEvents(function () {
            $modules = ModuleName::getValues();
            foreach ($modules as $module) {
                $triggers = ModuleName::getTriggerByModule($module);
                foreach ($triggers as $trigger) {
                    $user = User::hasRoleName(ModuleName::getRolesByModule($module))->inRandomOrder()->first();
                    NotificationSetting::create([
                        'module' => $module,
                        'trigger' => $trigger,
                        'subject' => $module . ' - Test Notification ' . $trigger,
                        'body' => 'Test Body',
                        'is_whatsapp' => true,
                        'is_email' => false,
                        'is_active' => true,
                        'to_id' => $user->id,
                        'cc' => 'cc1@admin.com,cc2@admin.com',
                        'bcc' => 'bcc1@admin.com',

                        // Note: this template from client example for testing
                        'template_namespace' => '8da88d6b_2918_4602_b705_b898031df66f',
                        'template_name' => 'pbm_approval',

                        'created_at' => now(),
                        'created_by' => 1,
                        'updated_at' => now(),
                        'updated_by' => 1,
                    ]);
                }
            }
        });
    }
}
