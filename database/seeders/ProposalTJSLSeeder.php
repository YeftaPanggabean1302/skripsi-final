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
        // DB::table('stakeholder_tjsl')->insert([
        //     [
        //         'jenis' => 'umum',
        //         'data' => '{"nama_yayasan":"yayasan penyalur 1", "nama_pic":"aan","nomor_pic":"0812345678"}',
        //     ],
        //     [
        //         'jenis' => 'kementrian',
        //         'data' => '{"kementrian":"kementrian kominfo", "nama_pic_kementrian":"koko","nomor_pic_kementrian":"0812345678"}',
        //     ],
        //     [
        //         'jenis' => 'dpr',
        //         'data' => '{"komisi":"Penegakan Hukum", "nama_anggota_pengusul":"kiki saputri","fraksi":"PDIP","nama_lembaga_penyalur":"Yayasan DPR", "nama_pic":"yanti","nomor_kontak_pic":"08123456"}',
        //     ],
        // ]);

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
            [
                'nomor_proposal' => 'PROP-0002/TJSL/SMI/0525',
                'tahun' => '2025',
                'status_id' => 6,
                'status_tanda_tangan_id' => null,
                'judul' => "Proposal 2",
                'tema_id' => 1,
                'tanggal_proposal' => '2025-05-25',
                'deskripsi' => 'Deskripsi proposal 2',
                'wilayah_id' => 1,
                'users_pic_id' => 1,
                'stakeholder_id' => 2,
            ],
            [
                'nomor_proposal' => 'PROP-0003/TJSL/SMI/0525',
                'tahun' => '2025',
                'status_id' => 5,
                'status_tanda_tangan_id' => null,
                'judul' => "Proposal 3",
                'tema_id' => 1,
                'tanggal_proposal' => '2025-05-25',
                'deskripsi' => 'Deskripsi proposal 3',
                'wilayah_id' => 1,
                'users_pic_id' => 1,
                'stakeholder_id' => 3,
            ],
        ]);

        DB::table('proposal_list_lembaga_penyalur_bantuan')->insert([
            [
                'proposal_id' => 1,
                'nama' => 'Yayasan Penyalur 1',
                'nib' => '123456',
                'npwp' => '123456',
                'email' => 'yayasan1@mail.com',
                'master_lembaga_penyalur_bantuan_id' => null,
            ],
            [
                'proposal_id' => 2,
                'nama' => 'Yayasan Penyalur 2',
                'nib' => '654321',
                'npwp' => '654321',
                'email' => 'yayasan2@mail.com',
                'master_lembaga_penyalur_bantuan_id' => null,
            ],
            [
                'proposal_id' => 3,
                'nama' => 'Yayasan Penyalur 3',
                'nib' => '987654',
                'npwp' => '987654',
                'email' => 'yayasan3@mail.com',
                'master_lembaga_penyalur_bantuan_id' => null,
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
            [
                'proposal_id' => 1,
                'nama' => 'Yayasan C',
                'master_lembaga_penerima_bantuan_id' => null,
            ],
            [
                'proposal_id' => 2,
                'nama' => 'Yayasan D',
                'master_lembaga_penerima_bantuan_id' => null,
            ],
            [
                'proposal_id' => 2,
                'nama' => 'Yayasan E',
                'master_lembaga_penerima_bantuan_id' => null,
            ],
            [
                'proposal_id' => 2,
                'nama' => 'Yayasan F',
                'master_lembaga_penerima_bantuan_id' => null,
            ],
            [
                'proposal_id' => 3,
                'nama' => 'Yayasan G',
                'master_lembaga_penerima_bantuan_id' => null,
            ],
            [
                'proposal_id' => 3,
                'nama' => 'Yayasan H',
                'master_lembaga_penerima_bantuan_id' => null,
            ],
            [
                'proposal_id' => 3,
                'nama' => 'Yayasan I',
                'master_lembaga_penerima_bantuan_id' => null,
            ],
        ]);

        DB::commit();
    }
}
