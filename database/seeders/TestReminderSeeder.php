<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Enums\ReminderEvery;
use App\Domain\Notification\Enums\ReminderName;
use App\Domain\Notification\Models\Reminder;
use Illuminate\Database\Seeder;
use Illuminate\Support\Arr;

class TestReminderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Reminder::withoutEvents(function () {
            foreach (ReminderName::getValues() as $value) {
                $user = User::hasRoleName(ReminderName::getRolesByModule($value))->inRandomOrder()->first();
                $is_repeat = rand(0, 1);

                Reminder::create([
                    'name' => $value,
                    'duration_day' => rand(1, 9),
                    'remind_day' => rand(1, 9),
                    'is_repeat' => $is_repeat,
                    'every' => $is_repeat ? Arr::random(ReminderEvery::getValues()) : null,
                    'subject' => 'Reminder - Test Notification ' . $value,
                    'body' => '<p>Sistem Management Tanggung Jawab Sosial dan Lingkungan (SMI TJSL)</p><p><br></p><p><br></p><p><br></p><p>Yang terhormat Bapak/Ibu {{user_name}}</p><p><br></p><p><br></p><p><br></p><p>Perlu peninjauan dan persetujuan atas permintaan berikut:</p><p><br></p><p>Jenis Permintaan: {{request_type}}</p><p><br></p><p>Nomor Dokumen Permintaan: {{request_number}}</p><p><br></p><p>Nama Pemohon: {{request_name}}</p><p><br></p><p>Status Permintaan: {{request_status}}</p><p><br></p><p><br></p><p><br></p><p>Untuk melihat detailnya, silakan klik tautan berikut: {{link}}</p><p><br></p><p>Terima kasih telah menggunakan layanan kami.</p>',
                    'is_whatsapp' => false,
                    'is_email' => true,
                    'is_active' => true,
                    'to_id' => $user->id,
                    'cc' => 'cc1@admin.com,cc2@admin.com',
                    'bcc' => 'bcc1@admin.com',

                    // Note: this template from client example for testing
                    // 'template_namespace' => '8da88d6b_2918_4602_b705_b898031df66f',
                    // 'template_name' => 'pbm_approval',

                    'created_at' => now(),
                    'created_by' => 1,
                    'updated_at' => now(),
                    'updated_by' => 1,
                ]);
            }
        });
    }
}
