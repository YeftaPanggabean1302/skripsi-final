<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TemaTJSLSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $temas = [
            'Bencana Alam',
            'Pendidikan/Pelatihan',
            'Peningkatan Kesehatan',
            'Sarana/Prasarana Umum',
            'Sarana Ibadah',
            'Pelestarian Alam',
            'Pengentasan Kemiskinan',
            'Seni Budaya',
        ];

        foreach ($temas as $tema) {
            DB::table('tema_tjsl')->updateOrInsert(
                ['tema' => $tema],
                [
                    'updated_at' => now(),
                    'created_at' => now(),
                    'created_by' => 1,
                ]
            );
        }
    }
}
