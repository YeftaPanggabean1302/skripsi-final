<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProposalTJSLSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::beginTransaction();


        DB::table('proposal_tjsl')->insert([
            [
                'nomor_proposal' => 'PROP-0001/TJSL/SMI/0525',
                'tahun' => '2025',
                'status_id' => 5,
                'status_tanda_tangan_id' => null,
                'judul' => "Proposal 1",
                'tema_id' => 1,
                'tanggal_proposal' => '2025-05-25',
                'deskripsi' => 'Deskripsi proposal 1',
                'wilayah_id' => 1,
                'users_pic_id' => 1,
                'stakeholder_id' => 1,
            ],
        ]);

      
        DB::table('proposal_list_lembaga_penerima_bantuan_tjsl')->insert([
            [
                'proposal_id' => 1,
                'nama' => 'Yayasan A',
                'master_lembaga_penerima_bantuan_id' => null,
            ],
            [
                'proposal_id' => 1,
                'nama' => 'Yayasan B',
                'master_lembaga_penerima_bantuan_id' => null,
            ],

        ]);
         DB::table('stakeholder_tjsl')->insert([
            [
                'jenis'=> 'umum',
                'data'=> '{"nama_yayasan":"yayasan penyalur 1", "nama_pic":"aan","nomor_pic":"0812345678"}',
            ]
         ]);

        DB::commit();
    }
}
