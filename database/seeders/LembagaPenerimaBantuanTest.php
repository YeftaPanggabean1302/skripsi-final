<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class LembagaPenerimaBantuanTest extends Seeder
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
                'nama' => 'Lembaga A',
                'nama_pic' => 'Andi Wijaya',
                'nomor_kontak_pic' => '081234567890',
                'email' => 'andi@lembagaa.com',
                'npwp' => '12.345.678.9-012.345',
                'nib' => '1234567890123',
                'alamat' => 'Jl. Merdeka No. 1, Jakarta',
                'longitude' => 106.827153,
                'latitude' => -6.175110,
                'provinsi' => 'DKI Jakarta',
                'kabupaten_kota' => 'Jakarta Pusat',
                'nama_akun_rekening' => 'Lembaga A',
                'nomor_rekening' => '1234567890',
                'nama_bank' => 'Bank Mandiri',
                'dokument' => 'dokumen_a.pdf',
                'locations_id' => 1,
                'deskripsi' => 'Lembaga penerima bantuan untuk pendidikan.',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
                'deleted_at' => null,
                'created_by' => 1,
                'updated_by' => 1,
                'deleted_by' => null,
            ],
            [
                'kriteria_id' => 2,
                'wilayah_id' => 2,
                'status_id' => 2,
                'nama' => 'Lembaga B',
                'nama_pic' => 'Budi Santoso',
                'nomor_kontak_pic' => '082345678901',
                'email' => 'budi@lembagab.com',
                'npwp' => '98.765.432.1-098.765',
                'nib' => '9876543210987',
                'alamat' => 'Jl. Sudirman No. 2, Bandung',
                'longitude' => 107.619123,
                'latitude' => -6.914744,
                'provinsi' => 'Jawa Barat',
                'kabupaten_kota' => 'Bandung',
                'nama_akun_rekening' => 'Lembaga B',
                'nomor_rekening' => '0987654321',
                'nama_bank' => 'Bank BRI',
                'dokument' => 'dokumen_b.pdf',
                'locations_id' => 2,
                'deskripsi' => 'Lembaga penerima bantuan untuk kesehatan.',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
                'deleted_at' => null,
                'created_by' => 2,
                'updated_by' => 2,
                'deleted_by' => null,
            ]
        ]);
    }
}
