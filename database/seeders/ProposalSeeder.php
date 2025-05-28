<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Carbon\Carbon;

class ProposalSeeder extends Seeder
{
    public function run()
    {
        DB::table('proposal_tjsl')->insert([
            [
                'lembaga_penerima_bantuan_id' => 1,
                'no_proposal' => 'PR-' . strtoupper(Str::random(6)),
                'tahun' => now()->year,
                'status_proposal_id' => 1,
                'status_tanda_tangan_id' => 1,
                'judul' => 'Pemberdayaan UMKM Berbasis Digital',
                // 'tema_id' => 1,
                'tanggal_proposal' => Carbon::parse('2025-05-01'),
                'deskripsi' => 'Program pemberdayaan UMKM lokal untuk meningkatkan kapasitas produksi dan pemasaran berbasis teknologi digital.',
                'wilayah_id' => 1,
                'users_pic_id' => 1,
                'stakeholder_id' => 1,
                'dokument' => 'proposal_umkm.pdf',
                'jumlah_bantuan' => 500000000,
                'jumlah_penerima_bantuan' => '150 pelaku UMKM',
                'program_kegiatan' => 'Pelatihan digital marketing, pengadaan alat produksi, dan sertifikasi produk.',
            ],
        ]);
    }
}
