<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MapSettingsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $settings = [
            [
                'name' => 'google_maps_api_key',
                'type' => 'text',
                'value' => '', // User to fill in .env or via UI if supported
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'google_maps_api_id',
                'type' => 'text',
                'value' => '', // User to fill in .env or via UI if supported
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        foreach ($settings as $setting) {
            DB::table('settings_tjsl')->updateOrInsert(
                ['name' => $setting['name']],
                $setting
            );
        }
    }
}
