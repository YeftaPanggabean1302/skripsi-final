<?php

namespace Database\Seeders;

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
            NotificationSetting::factory(20)->create();
        });
    }
}
