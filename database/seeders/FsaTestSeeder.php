<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class FsaTestSeeder extends Seeder
{
    public function run()
    {
        // Nonaktifkan foreign key constraints (jika ada relasi)
        DB::table('form_survey_awal_tjsl')->truncate();
        DB::table('form_survey_awal_tjsl')->insert([
            [
                'proposal_id'              => 1,
                'tanggal_fsa'             => Carbon::parse('2025-05-20'),
                'jumlah_bantuan_diajukan' => 1000000000,
                'tahapan'                 => 'Tahap Verifikasi Lapangan',
                'dokument'                => 'images/pdf/dummy.pdf',
                'butuh_survei'            => 1,
                'created_at'              => Carbon::now(),
            ],
        ]);
    }
}
