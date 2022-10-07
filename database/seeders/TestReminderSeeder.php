<?php

namespace Database\Seeders;

use App\Domain\Notification\Models\Reminder;
use Illuminate\Database\Seeder;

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
            Reminder::factory(15)->create();
        });
    }
}
