<?php

namespace Database\Seeders;

use App\Domain\PUMK\MasterData\Models\NotificationPUMK as ModelsNotificationPUMK;
use Illuminate\Database\Seeder;
use App\Models\NotificationPUMK;

class NotificationTest extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        for ($i = 1; $i <= 10; $i++) {
            ModelsNotificationPUMK::create([
                "media" => $i % 2 == 0 ? 'System' : 'Email',
                "modul" => $i % 3 == 0 ? 'Covenant' : ($i % 3 == 1 ? 'Assessment' : 'Memo Penyaluran'),
                "subject" => "Subject $i",
                "trigger" => $i % 3 == 0 ? 'draft' : ($i % 3 == 1 ? 'selesai' : 'general'),
                "schedule" => $i % 4 == 0 ? 'd+' : ($i % 4 == 1 ? 'd-' : ($i % 4 == 2 ? 'weekly' : 'monthly')),
                "due" => $i % 4 == 2 ? json_encode(['senin', 'selasa']) : ($i % 4 == 0 || $i % 4 == 1 ? json_encode([1]) : json_encode([1, 4])),
                "to" => "licknos@gmail.com;fans.sweater@gmail.com",
                "cc" => "licknos@gmail.com;fans.sweater@gmail.com",
                "bcc" => "",
                "message" => "This is a test message $i",
                "is_active" => true,
                "created_by" => 1,
                "updated_by" => 1
            ]);
        }
    }
}
