<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class WilayahTJSL extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('wilayah_tjsl')->insert([
            ['nama' => 'Sumatra'],
            ['nama' => 'Jawa dan Bali'],
            ['nama' => 'Jabodetabek'],
            ['nama' => 'Indonesia Tengah & Timur'],
        ]);
    }
}
