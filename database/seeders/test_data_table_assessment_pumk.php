<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class test_data_table_assessment_pumk extends Seeder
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

        for ($i = 0; $i < 100; $i++) {
            $data[] = [
                'lembaga_penyaluran_details_pumk_id'  => rand(82, 9999),
                'nama_file_assessment'       => "Test " . $i,
                "tanggal_assessment"        => date("Y-m-d H:i:s"),
                "tahun_penyaluran"          => "2024",
                "sektor_bantuan"            => "PUMK",
                "jumlah_anggaran"           => rand(1000, 100000),
                "jumlah_mitra_binaan"       => $i,
                "upload_file"               => json_encode(["filename".$i.".pdf", "filename".$i.".jpg"]),
                "created_by"                => 1,
                "updated_by"                => 1,
                "created_at"                => date("Y-m-d H:i:s"),
                "status"                    => "selesai",
                "nama_lembaga"              => "selesai",
                "alamat_lembaga"            => "assdasdsadaasdd"
            ];
        }

        DB::table('assessment_pumk')->insert($data);
    }
}
