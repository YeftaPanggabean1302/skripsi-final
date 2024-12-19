<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Seeder;

class SektorPenyaluranSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Data to be inserted
        $sektors = [
            ['nama_sektor_penyaluran' => 'Perdagangan', 'created_by' => 1, 'created_at' => now()],
            ['nama_sektor_penyaluran' => 'Pertanian', 'created_by' => 1, 'created_at' => now()],
            ['nama_sektor_penyaluran' => 'Perkebunan', 'created_by' => 1, 'created_at' => now()],
            ['nama_sektor_penyaluran' => 'Jasa', 'created_by' => 1, 'created_at' => now()],
            ['nama_sektor_penyaluran' => 'Kerajinan/Kriya', 'created_by' => 1, 'created_at' => now()],
            ['nama_sektor_penyaluran' => 'Peternakan', 'created_by' => 1, 'created_at' => now()],
        ];

        // Insert data into the sektor_penyaluran_pumk table
        DB::table('sektor_penyaluran_pumk')->insert($sektors);
    }
}
