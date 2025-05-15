<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class TestMaster extends Seeder
{
    public function run(): void
    {
        DB::table('master_lembaga_penyalur_bantuan_tjsl')->truncate();
       DB::table('master_lembaga_penyalur_bantuan_tjsl')->insert([
    [
        'kriteria_id' => 1,
        'nama' => 'Advent ',
        'email' => '999@example.com',
        'nib' => '999',
        'npwp' => '88',
        'alamat' => 'Bandung',
        'longitude' => '123.44',
        'latitude' => '-123.44',
        'nama_akun_rekening' => 'Yayasan 1',
        'nama_bank' => 'Bank BRI',
        'no_rekening' => '5810',
    ],
    [
        'kriteria_id' => 2,
        'nama' => 'GMAHK ',
        'email' => '333@example.com',
        'nib' => '222',
        'npwp' => '111',
        'alamat' => 'Jakarta',
        'longitude' => '938.77',
        'latitude' => '-938.77',
        'nama_akun_rekening' => 'Yayasan 2',
        'nama_bank' => 'Bank BCA',
        'no_rekening' => '6213',
    ],
    [
        'kriteria_id' => 3,
        'nama' => 'CFA ',
        'email' => '777@example.com',
        'nib' => '564',
        'npwp' => '666',
        'alamat' => 'Medan',
        'longitude' => '990.77',
        'latitude' => '-990.77',
        'nama_akun_rekening' => 'Yayasan 3',
        'nama_bank' => 'Bank Mandiri',
        'no_rekening' => '7921',
    ],
]);


    }
}
