<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class FsaSeeder extends Seeder
{
    public function run()
    {
      
        DB::table('form_survey_awal_tjsl')->insert([
            [
                'proposal_id' => 1,
                'tanggal_fsa' => Carbon::parse('2025-05-10'),
                'jumlah_bantuan_diajukan' => 750000000, 
                'tahapan' => 'Menunggu',
                'dokument' => 'fsa_umkm_digital.pdf',
                'butuh_survei' => 1,
            ],
        ]);
    }   
}
