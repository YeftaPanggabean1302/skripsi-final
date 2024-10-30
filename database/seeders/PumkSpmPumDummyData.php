<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Faker\Factory as Faker;
use Illuminate\Support\Facades\DB;

class PumkSpmPumDummyData extends Seeder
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
                "assessment_pumk_id" => 1,
                "status" => "selesai",
                "upload_file_invoice" => "upload",
                "upload_file_kwitansi" => "upload",
                "created_by" => 1,
                "updated_by" => 1,
                "created_at" => date("Y-m-d H:i:s"),
                "updated_at" => date("Y-m-d H:i:s"),
            ];
        }

        DB::table('spm_pum_pumk')->insert($data);
    }
}


