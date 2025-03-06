<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class NotificationStatus extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $statuses = ['active', 'inactive', 'draft'];

        foreach ($statuses as $status) {
            DB::table('notification_status_pumk')->updateOrInsert(
                ['status' => $status],
                ['status' => $status, 'created_at' => now(), 'updated_at' => now(), 'created_by' => 1, 'updated_by' => 1],
            );
        }
    }
}
