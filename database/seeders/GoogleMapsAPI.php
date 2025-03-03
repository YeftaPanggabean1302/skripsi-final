<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class GoogleMapsAPI extends Seeder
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
                'value' => 'AIzaSyDe4FsF5jvvgX_H7CfyN4BJDMBWcvBX3Yc', // For Now Using GASS-DEV Key
                'created_by' => 1,
                'updated_by' => 1,
            ],
            [
                'name' => 'google_maps_api_id',
                'value' => 'd83ced05eaff941d', // For Now Using GASS-DEV ID
                'created_by' => 1,
                'updated_by' => 1,
            ],
        ];

        foreach ($settings as $setting) {
            DB::table('settings_pumk')->updateOrInsert(
                ['name' => $setting['name']],
                [
                    'value' => $setting['value'],
                    'created_by' => $setting['created_by'],
                    'updated_by' => $setting['updated_by'],
                ]
            );
        }
    }
}
