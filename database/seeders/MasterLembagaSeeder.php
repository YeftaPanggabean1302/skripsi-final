<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterLembagaSeeder extends Seeder
{
    public function run()
    {
        DB::table('master_lembaga_penerima_bantuan_tjsl')->insert([
            [
                'nama' => 'Yayasan Harapan Bangsa',
                'pic_penerima' => 'Budi Santoso',
                'pic_kontak' => '081234567890',
                'alamat' => 'Jl. Merdeka No. 10, Jakarta',
                'longitude' => '106.827153',
                'latitude' => '-6.175110',
                'wilayah_id' => 1,
                'location_id' => 1,
            ],
            [
                'nama' => 'Lembaga Cinta Kasih',
                'pic_penerima' => 'Siti Aminah',
                'pic_kontak' => '082134567891',
                'alamat' => 'Jl. Kebon Jeruk No. 20, Bandung',
                'longitude' => '107.609810',
                'latitude' => '-6.914744',
                'wilayah_id' => 2,
                'location_id' => 2,
            ],
            [
                'nama' => 'Rumah Peduli Sesama',
                'pic_penerima' => 'Timoty Geraldo',
                'pic_kontak' => '083145678912',
                'alamat' => 'Bandung No. 30',
                'longitude' => '2132313',
                'latitude' => '7777',
                'wilayah_id' => 3,
                'location_id' => 3,
            ],
            [
                'nama' => 'Komunitas Tangan Belum Dicuci',
                'pic_penerima' => 'Miracle Ray',
                'pic_kontak' => '085267891234',
                'alamat' => 'Jl. Pahlawan No. 5, Surabaya',
                'longitude' => '112.750833',
                'latitude' => '-7.257472',
                'wilayah_id' => 4,
                'location_id' => 4,
            ],
            [
                'nama' => 'Bakti Sosial Baik Sekali',
                'pic_penerima' => 'Vernon Tamba',
                'pic_kontak' => '087812345678',
                'alamat' => 'Jl. Gatot Subroto No. 15, Medan',
                'longitude' => '98.672222',
                'latitude' => '3.595196',
                'wilayah_id' => 5,
                'location_id' => 5,
            ],
        ]);
    }
}
