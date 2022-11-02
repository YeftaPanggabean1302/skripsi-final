<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use Illuminate\Database\Seeder;

class TestNotificationSettingToMailSeeder extends Seeder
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
                        'body' => '<p>Sistem Management Tanggung Jawab Sosial dan Lingkungan (SMI TJSL)</p><p><br></p><p><br></p><p><br></p><p>Yang terhormat Bapak/Ibu {{user_name}}</p><p><br></p><p><br></p><p><br></p><p>Perlu peninjauan dan persetujuan atas permintaan berikut:</p><p><br></p><p>Jenis Permintaan: {{request_type}}</p><p><br></p><p>Nomor Dokumen Permintaan: {{request_number}}</p><p><br></p><p>Nama Pemohon: {{request_name}}</p><p><br></p><p>Status Permintaan: {{request_status}}</p><p><br></p><p><br></p><p><br></p><p>Untuk melihat detailnya, silakan klik tautan berikut: {{link}}</p><p><br></p><p>Terima kasih telah menggunakan layanan kami.</p>',
                        'is_whatsapp' => false,
                        'is_email' => true,
                        'is_active' => true,
                        'to_id' => $user->id,
                        'cc' => 'cc1@admin.com,cc2@admin.com',
                        'bcc' => 'bcc1@admin.com',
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
