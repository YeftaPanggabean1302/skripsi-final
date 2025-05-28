<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Carbon\Carbon;

class ProposalLagi extends Seeder
{
    public function run()
    {
        DB::table('proposal_tjsl')->insert([
            [
                'lembaga_penerima_bantuan_id' => 3,
                'no_proposal' => 'TX-' . strtoupper(Str::random(6)),
                'tahun' => now()->year,
                'status_proposal_id' => 4,
                'status_tanda_tangan_id' => 1,
                'judul' => 'Keluarga Pendeta Panggabean',
                // 'tema_id' => 1,
                'tanggal_proposal' => Carbon::parse('2025-06-01'),
                'deskripsi' => 'Keluarg Besar Pendeta Panggabean.',
                'wilayah_id' => 1,
                'users_pic_id' => 1,
                'stakeholder_id' => 1,
                'dokument' => 'proposal_umkm.pdf',
                'jumlah_bantuan' => 500000000,
                'jumlah_penerima_bantuan' => '200 pelaku UMKM',
                'program_kegiatan' => 'Penginjilan Keluarga Pendeta Panggabean.',
            ],
        ]);
    }
}
