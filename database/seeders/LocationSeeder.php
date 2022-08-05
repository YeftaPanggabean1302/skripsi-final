<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LocationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $filename = __DIR__ . '/../dummies/locations.csv';
        $headers = ['postal_code', 'village', 'district', 'city', 'province'];
        $data = csvToArray($headers, $filename);
        $collections = collect($data)->map(function ($data) {
            return [
                'village' => trim($data['village']),
                'district' => trim($data['district']),
                'city' => trim($data['city']),
                'province' => trim($data['province']),
                'postal_code' => trim($data['postal_code']),
                'created_by' => 1,
                'created_at' => now(),
                'updated_by' => 1,
                'updated_at' => now(),
            ];
        });

        foreach ($collections->chunk(50) as $item) {
            DB::table('locations')->insert($item->toArray());
        }
    }
}
