<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class MitraBinaan extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $faker = Faker::create();

        $data = [];

        for ($i = 0; $i < 25; $i++) {
            $data[] = [
                // 'id_mitra_binaan'           => $i,  // You can set this to the appropriate value, e.g., $i or a specific ID
                'id_lembaga_penyalur_details' => 1,  // Update this as per your requirement
                'status'                     => 'selesai', 
                // 'created_by'                 => 1, 
            ];
        }

        DB::table('mitra_binaan_pumk')->insert($data);
    }
}
