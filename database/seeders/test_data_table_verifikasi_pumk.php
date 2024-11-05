<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class test_data_table_verifikasi_pumk extends Seeder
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
                "assessment_pumk_id"    => 1,
                "nama_file_verifikasi"  => "asdf",
                "nomor_perjanjian"      => "asdf",
                "tanggal_verifikasi"    => date("Y-m-d H:i:s"),
                "upload_file"           => "upload",
                "status"                => "selesai",
                "created_by"            => 1,
                "updated_by"            => 1,
                "created_at"            => date("Y-m-d H:i:s"),
                // "updated_at"            =>date("Y-m-d H:i:s"), 
            ];
        }

        DB::table('verifikasi_pumk')->insert($data);
    }
}
