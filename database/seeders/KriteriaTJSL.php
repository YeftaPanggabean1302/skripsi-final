<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class KriteriaTJSL extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('kriteria_lembaga_penyalur_tjsl')->insert([
            ['kriteria' => 'Dapat Di Percaya'],
            ['kriteria' => 'Dicek Lebih Lanjut'],
            ['kriteria' => 'Blacklist'],
        ]);
    }
}
