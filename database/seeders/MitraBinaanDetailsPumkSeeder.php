<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class MitraBinaanDetailsPumkSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $data = [];

        for ($i = 1; $i <= 50; $i++) {
            $data[] = [
                // 'id_mitra_binaan_details' => Str::uuid(), // Generate unique UUID
                'nama_mitra_binaan' => 'Mitra Binaan ' . $i, // Dummy name
                'nik' => str_pad(rand(1000000000000000, 9999999999999999), 16, '0', STR_PAD_LEFT), // Random 16-digit NIK
                'alamat_mitra_binaan' => 'Alamat Mitra Binaan ' . $i, // Dummy address
                'nomor_telepon' => '08' . rand(1000000000, 9999999999), // Random Indonesian phone number
                'jenis_usaha' => ['Perdagangan', 'Jasa', 'Pertanian', 'Kerajinan/Kriya', 'Perkebunan', 'Peternakan'][rand(0, 5)], // Random business type
                'id_sektor_penyaluran' => rand(1, 6), // Random sector ID between 1 and 6
                'jumlah_pembiayaan' => rand(1000000, 50000000), // Random financing amount (1 million to 50 million)
                'created_at' => now(),
                // 'updated_at' => now(),
            ];
        }

        DB::table('mitra_binaan_details_pumk')->insert($data);
    }
}
