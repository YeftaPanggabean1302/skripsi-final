<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class test_data_Mitra_Binaan_Detail extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $faker = Faker::create();

        $data = [];

        for ($i = 0; $i < 25; $i++) {
            $data[] = [
                // 'id_mitra_binaan_details'   => $i,  // You can set this to the appropriate value, e.g., $i or a specific ID
                'nama_mitra_binaan'         => "Mitra Binaan ".$i,  // Update this as per your requirement
                'nik'                       => $i.$i."123".$i,  // Update this as per your requirement
                'alamat_mitra_binaan'       => "Jakarta",  // Update this as per your requirement
                'nomor_telepon'             => 11123123123,  // Update this as per your requirement
                'jenis_usaha'               => "UMKM",  // Update this as per your requirement
                'id_sektor_penyaluran'      => rand(2,7),  // Update this as per your requirement
                'jumlah_pembiayaan'         => rand(1000,100000),  // Update this as per your requirement
                // 'status'                    => 'selesai', 
                // 'created_by'                 => 1, 
            ];
        }

        
        DB::table('mitra_binaan_details_pumk')->insert($data);
    }
}
