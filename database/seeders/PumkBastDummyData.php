<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Faker\Factory as Faker;
use Illuminate\Support\Facades\DB;

class PumkBastDummyData extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('bast_pumk')->truncate();
        $faker = Faker::create();

        $data = [];

        for ($i = 0; $i < 100; $i++) {
            $data[] = [  
                "assessment_pumk_id"    => 1,
                "nama_file_bast"        =>"asdf",
                "pihak_pertama"         =>"asdf",
                "pihak_kedua"           =>"asdf",
                "jumlah_anggaran_pumk"  =>10000000,
                "upload_file"           =>"upload",
                "status" => $faker->randomElement(["draft", "selesai"]),
                "created_by"            =>1,
                "updated_by"            =>1,
                "created_at"            =>date("Y-m-d H:i:s"),
                "updated_at"            =>date("Y-m-d H:i:s"), 
            ];
        }

        DB::table('bast_pumk')->insert($data);
    }
}
