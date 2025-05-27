<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class FsaDong extends Seeder
{
    public function run()
    {
      
        DB::table('form_survey_awal_tjsl')->insert([
            [
                'proposal_id'              => 4,
                'tanggal_fsa'             => Carbon::parse('2025-06-20'),
                'jumlah_bantuan_diajukan' => 500000000,
                'tahapan'                 => 'Konfirmasi',
                'dokument'                => 'test.pdf',
                'butuh_survei'            => 1,
                'created_at'              => Carbon::now(),
            ],
        ]);
    }   
}
