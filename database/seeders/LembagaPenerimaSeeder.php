<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LembagaPenerimaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('lembaga_penerima_bantuan_tjsl')->insert([
            [
                'kriteria_id'           => 2,
                'wilayah_id'            => 3,
                'status_id'             => 4,
                'nama'                  => 'Yayasan Peduli Bangsa',
                'nama_pic'              => 'Siti Nurhaliza',
                'nomor_kontak_pic'      => '089876543210',
                'email'                 => 'siti@yayasanpedulibangsa.org',
                'NPWP'                  => '98.765.432.1-234.567',
                'NIB'                   => '1234567890123',
                'Alamat'                => 'Jl. Kesejahteraan No. 88, Bandung',
                'Latitude'              => '-6.914744',
                'Longitude'             => '107.609810',
                'provinsi'              => 'Jawa Barat',
                'kabupaten_kota'        => 'Bandung',
                'nama_akun_rekening'    => 'Yayasan Peduli Bangsa',
                'nomor_rekening'        => '0987654321',
                'nama_bank'             => 'Bank Rakyat Indonesia',
                'dokument'              => 'images/pdf/dummy.pdf',
                'locations_id'          => 2,
                'Deskripsi'             => 'Yayasan ini bergerak dalam bidang pendidikan dan kesehatan masyarakat.',
            ],
        ]);
    }
}
