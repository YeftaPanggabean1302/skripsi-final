<?php

namespace Database\Seeders;

use App\Domain\MasterData\Models\Location;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Str;

class LocationSeeder extends Seeder
{
    const JABODETABEK = 'Jabodetabek';
    const SUMATERA = 'Sumatera';
    const JAVA = 'Jawa';
    const CENTRAL_AND_EAST_INDONESIA = 'Indonesia Tengah dan Timur';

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

            ];
        });

        DB::transaction(function () use ($collections) {
            foreach ($collections->chunk(50) as $items) {
                $locationDatas = [];
                foreach ($items as $item) {
                    $region = null;
                    if (Str::contains($item['province'], ['DKI Jakarta', 'Jawa Barat', 'Banten'])) {
                        $region = self::JABODETABEK;
                    } else if (Str::contains($item['province'], ['Jawa Tengah', 'Jawa Timur', 'DI Yogyakarta'])) {
                        $region = self::JAVA;
                    } else if (Str::contains($item['province'], ['Nanggroe Aceh Darussalam', 'Riau', 'Kepulauan Riau', 'Bengkulu', 'Jambi', 'Kepulauan Bangka Belitung', 'Lampung', 'Sumatera'])) {
                        $region = self::SUMATERA;
                    } else {
                        $region = self::CENTRAL_AND_EAST_INDONESIA;
                    }

                    array_push($locationDatas, [
                        'village' => $item['village'],
                        'district' => $item['district'],
                        'city' => $item['city'],
                        'province' => $item['province'],
                        'postal_code' => $item['postal_code'],
                        'region' => $region,
                        'created_by' => 1,
                        'created_at' => now(),
                        'updated_by' => 1,
                        'updated_at' => now(),
                    ]);
                }
                DB::table('locations')->insert($locationDatas);
            }
        });
    }
}
