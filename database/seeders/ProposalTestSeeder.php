<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Carbon\Carbon;

class ProposalTestSeeder extends Seeder
{
    public function run()
    {
        DB::table('proposal_tjsl')->insert([
            [
                'lembaga_penerima_bantuan_id' => 2,
                'no_proposal'                 => 'PR-' . strtoupper(Str::random(6)),
                'tahun'                       => now()->year,
                'status_proposal_id'         => 2,
                'status_tanda_tangan_id'     => 2,
                'judul'                       => 'Pengembangan Pusat Belajar Anak Daerah Terpencil',
                'tema_id'                     => 3,
                'tanggal_proposal'           => Carbon::parse('2025-04-15'),
                'deskripsi'                   => 'Proposal ini bertujuan untuk membangun pusat belajar di daerah pelosok dengan fasilitas pendidikan digital.',
                'wilayah_id'                  => 3,
                'users_pic_id'                => 2,
                'stakeholder_id'              => 2,
                'dokument'                    => 'images/pdf/dummy.pdf',
                'jumlah_bantuan'              => 250000000,
                'jumlah_penerima_bantuan'     => '300 anak usia sekolah',
                'program_kegiatan'            => 'Pembangunan pusat belajar, pelatihan guru, dan penyediaan perangkat pembelajaran digital.',
            ],
        ]);
    }
}
