<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class JenisStakeHolder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $data = [
            ['nama' => 'DPR', 'created_by' => 1, 'updated_by' => 1],
            ['nama' => 'DPD', 'created_by' => 1, 'updated_by' => 1],
            ['nama' => 'Kemenkeu', 'created_by' => 1, 'updated_by' => 1],
            ['nama' => 'Lembaga Pemerintah', 'created_by' => 1, 'updated_by' => 1],
            ['nama' => 'Pemda', 'created_by' => 1, 'updated_by' => 1],
            ['nama' => 'Lembaga Pendidikan', 'created_by' => 1, 'updated_by' => 1],
            ['nama' => 'NGO/Yayasan', 'created_by' => 1, 'updated_by' => 1],
            ['nama' => 'Pilih Internal', 'created_by' => 1, 'updated_by' => 1],
            ['nama' => 'Lainnya', 'created_by' => 1, 'updated_by' => 1],
        ];

        foreach ($data as $row) {
            DB::table('jenis_stakeholder_tjsl')->updateOrInsert(
                ['nama' => $row['nama']],
                $row
            );
        }
    }
}
