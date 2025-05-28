<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LembagaPenerimaDong extends Seeder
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
                'status_id' => 4,
                'nama' => 'GMAHK',
                'nama_pic' => 'Sartika Panggabean',
                'nomor_kontak_pic' => '081322162093',
                'email' => 'yosiagabe45@gmail.com',
                'NPWP' => '3115081302024',
                'NIB' => '777777777777',
                'Alamat' => 'Jl. TBA, Jakarta',
                'Latitude' => '-7.200000',
                'Longitude' => '109.816666',
                'provinsi' => 'Bengkulu',
                'kabupaten_kota' => 'Bengkulu kota',
                'nama_akun_rekening' => 'Panggabean',
                'nomor_rekening' => '581008123',
                'nama_bank' => 'Bank BRI',
                'dokument' => 'dokumen1.pdf',
                'locations_id' => 2,
                'Deskripsi' => 'Keluarga Panggabean',
            ],
         ]);
    }
}
