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
            ['nama' => 'Dapat Di Percaya'],
            ['nama' => 'Dicek Lebih Lanjut'],
            ['nama' => 'Blocklist'],
        ]);
    }
}
