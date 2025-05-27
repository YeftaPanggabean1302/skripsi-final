<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LembagaPenerimaBantuanSeeder extends Seeder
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
                'kriteria_id' => 1,
                'wilayah_id' => 1,
                'status_id' => 1,
                'nama' => 'Lembaga Sejahtera',
                'nama_pic' => 'Budi Santoso',
                'nomor_kontak_pic' => '081234567890',
                'email' => 'budi@lembagasejahtera.org',
                'NPWP' => '12.345.678.9-012.345',
                'NIB' => '9876543210987',
                'Alamat' => 'Jl. Merdeka No. 1, Jakarta',
                'Latitude' => '-6.200000',
                'Longitude' => '106.816666',
                'provinsi' => 'DKI Jakarta',
                'kabupaten_kota' => 'Jakarta Pusat',
                'nama_akun_rekening' => 'Lembaga Sejahtera',
                'nomor_rekening' => '1234567890',
                'nama_bank' => 'Bank Negara Indonesia',
                'dokument' => 'dokumen1.pdf',
                'locations_id' => 1,
                'Deskripsi' => 'Lembaga ini fokus pada pengembangan masyarakat marginal.',
            ],
         ]);
    }
}
