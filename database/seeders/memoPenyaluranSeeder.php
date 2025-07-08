<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class memoPenyaluranSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        \DB::table('memo_penyaluran_tjsl')->insert([
            [
                'memo_payung_id' => 1,
                'status_id' => 2,
                'penyaluran_ke' => 1,
                'nomor_penyaluran' => 'MPN-001',
                'perihal' => 'Penyaluran Dana Tahap 1',
                'tanggal' => '2025-07-01',
                'dokument' => 'dokumen1.pdf',
            ],
            [
                'memo_payung_id' => 2,
                'status_id' => 4,
                'penyaluran_ke' => 2,
                'nomor_penyaluran' => 'MPN-002',
                'perihal' => 'Penyaluran Dana Tahap 2',
                'tanggal' => '2025-07-02',
                'dokument' => 'dokumen2.pdf',
            ],
            // Tambahkan data lain sesuai kebutuhan
        ]);
    }
}
