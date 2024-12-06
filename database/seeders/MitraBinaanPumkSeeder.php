<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class MitraBinaanPumkSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $data = [];

        for ($i = 1; $i <= 50; $i++) {
            $data[] = [
                'id_lembaga_penyalur_details' => rand(1, 10), // Random id_lembaga_penyalur_details (1, 2, 3)
                // 'id_mitra_binaan_details' => Str::uuid(),  // Generate unique UUID
                'id_mitra_binaan_details' => rand(1, 10),  // Generate unique UUID
                'status' => 'selesai',
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        DB::table('mitra_binaan_pumk')->insert($data);
    }
}
