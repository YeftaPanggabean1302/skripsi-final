<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class test_data_mitra_binaan extends Seeder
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

        for ($i = 0; $i < 50; $i++) {
            $data[] = [
                'lembaga_penyalur_pumk_id'  => rand(1, 10),
                'nama_lembaga_penyalur'     => "Lembaga " . $i,
                'nama_mitra_binaan'         => "Mitra binaan " . $i,
                'alamat_mitra_binaan'       => "Alamat " . $i,
                'nama_pic'                  => "Test " . $i,
                "tanggal_assessment"        => date("Y-m-d H:i:s"),
                "nomor_telepone"            => "021-1231234",
                "jabatan"                   => "Jabatan " . $i,
                "nama_akun_rekening_bank"   => "Akun bank" . $i,
                "nama_bank"                 => "BCA" || "Mandiri",
                "nomor_rekening_bank"       => "008981423".$i,
                "kantor_cabang_bank"        => "Jakarta barat",
                // "jumlah_anggaran"           => rand(10000, 1000000),
                // "jumlah_mitra_binaan"       => $i,
                // "upload_file"               => json_encode(["filename".$i.".pdf", "filename".$i.".jpg"]),
                "created_by"                => 1,
                // "updated_by"                => 1,
                "created_at"                => date("Y-m-d H:i:s"),
                "status"                    => "selesai",
                "nama_lembaga"              => "selesai",
                "alamat_lembaga"            => "assdasdsadaasdd"
            ];
        }

        DB::table('assessment_pumk')->insert($data);
    }
}
