<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Faker\Factory as Faker;
use Illuminate\Support\Facades\DB;

class PumkFpkkDummyData extends Seeder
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
                "nama_file_fpkk"        => "asdasdasd",
                "nomor_fpkk"            => "aasdsada",
                "nama_kegiatan"         => "asdasdasd",
                "tanggal_fpkk"          => date("Y-m-d H:i:s"),
                "estimasi_biaya"        => 111,
                "waktu_pelaksanaan"     => date("Y-m-d H:i:s"),
                "upload_file"           => "upload",
                "status"                => "selesai",
                "created_by"            => 1,
                "updated_by"            => 1,
                "created_at"            => date("Y-m-d H:i:s"),
                "updated_at"            => date("Y-m-d H:i:s"),               
            ];
        }

        DB::table('fpkk_pumk')->insert($data);
    }
}
