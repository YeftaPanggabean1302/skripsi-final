<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterLembagaPenyalurSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('master_lembaga_penyalur_bantuan_tjsl')->insert([
            'kriteria_id' => 1,
            'nama' => 'Yayasan Peduli Sesama',
            'email' => 'yayasan@peduli.org',
            'nib' => '01.234.567.8-901.000',
            'npwp' => '1234567890123',
            'alamat' => 'Jl. Merdeka No.1, Jakarta',
            'longitude' => '-6.200000',
            'latitude' => '106.816666',
            'nama_akun_rekening' => 'Yayasan Peduli',
            'nama_bank' => 'Bank BNI',
            'no_rekening' => '1234567890',
           
        ]);
    }
}