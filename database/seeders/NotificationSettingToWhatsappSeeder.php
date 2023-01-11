<?php

namespace Database\Seeders;

use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Whatsapp\Models\WhatsappTemplate;
use Illuminate\Database\Seeder;

class NotificationSettingToWhatsappSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $templates = [
            ['name' => 'menunggu_persetujuan', 'namespace' => '8da88d6b_2918_4602_b705_b898031df66f'],
            ['name' => 'disetujui_ditolak', 'namespace' => '8da88d6b_2918_4602_b705_b898031df66f'],
            ['name' => 'revisi_document', 'namespace' => '8da88d6b_2918_4602_b705_b898031df66f'],
            ['name' => 'pengajuan_ke_pic_dh', 'namespace' => '8da88d6b_2918_4602_b705_b898031df66f'],
        ];

        WhatsappTemplate::withoutEvents(function () use ($templates) {
            foreach ($templates as $template) {
                WhatsappTemplate::updateOrCreate($template, [
                    'is_active' => true,
                    'created_at' => now(),
                    'created_by' => 1,
                    'updated_at' => now(),
                    'updated_by' => 1,
                ]);
            }
        });

        NotificationSetting::withoutEvents(function () {
            $modules = ModuleName::getValues();
            foreach ($modules as $module) {
                $triggers = ModuleName::getTriggerByModule($module);
                foreach ($triggers as $trigger) {
                    if ($trigger == TriggerModuleName::APPROVAL) {
                        $whatsappTemplateName = 'menunggu_persetujuan';
                    } elseif ($trigger == TriggerModuleName::APPROVED_REJECTED) {
                        $whatsappTemplateName = 'disetujui_ditolak';
                    } elseif ($trigger == TriggerModuleName::FEEDBACK_REVISION) {
                        $whatsappTemplateName = 'revisi_document';
                    } else {
                        $whatsappTemplateName = 'pengajuan_ke_pic_dh';
                    }

                    NotificationSetting::updateOrCreate([
                        'module' => $module,
                        'trigger' => $trigger,
                    ], [
                        'body' => 'Template whatsapp sudah otomatis dari jatis',
                        'is_whatsapp' => true,
                        'is_email' => false,
                        'is_active' => false,

                        'whatsapp_template_id' => WhatsappTemplate::whereName($whatsappTemplateName)->first()->id,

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
