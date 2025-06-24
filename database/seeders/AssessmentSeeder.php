<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AssessmentSeeder extends Seeder
{
    public function run()
    {
        DB::table('assessment_tjsl')->insert([
            [
                'proposal_id' => 5,
                'status_id' => 2,
                'tanggal_assessment' => '2023-01-15',
                'tema_id' => 1,
                'jumlah_bantuan_disetujui' => 1000000,
                'termin_pencairan' => 1,
                'sdgs' => json_encode(['gambar' => '/images/alert/alert-tidak-survey.svg', 'nama' => 'Test 1']),
                'memo_penyaluran_ke' => 1,
            ],
            [
                'proposal_id' => 6,
                'status_id' => 2,
                'tanggal_assessment' => '2023-02-20',
                'tema_id' => 2,
                'jumlah_bantuan_disetujui' => 2000000,
                'termin_pencairan' => 2,
                 'sdgs' => json_encode(['gambar' => '/images/alert/alert-tidak-survey.svg', 'nama' => 'Test 2']),
                'memo_penyaluran_ke' => 2,
            ],
            [
                'proposal_id' => 7,
                'status_id' => 4,
                'tanggal_assessment' => '2023-03-10',
                'tema_id' => 3,
                'jumlah_bantuan_disetujui' => 1500000,
                'termin_pencairan' => 3,
                'sdgs' => json_encode(['gambar' => '/images/alert/alert-tidak-survey.svg', 'nama' => 'Test 3']),
                'memo_penyaluran_ke' => 3,
            ],
        ]);
    }
}