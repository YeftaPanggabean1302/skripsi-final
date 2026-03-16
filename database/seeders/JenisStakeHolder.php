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
        $statusId = DB::table('status_tjsl')->where('status', 'Aktif')->value('id');

        $data = [
            ['nama' => 'Regulator', 'created_by' => 1, 'updated_by' => 1, 'status_id' => $statusId],
            ['nama' => 'DPD', 'created_by' => 1, 'updated_by' => 1, 'status_id' => $statusId],
            ['nama' => 'Kemenkeu', 'created_by' => 1, 'updated_by' => 1, 'status_id' => $statusId],
            ['nama' => 'Lembaga Pemerintah', 'created_by' => 1, 'updated_by' => 1, 'status_id' => $statusId],
            ['nama' => 'Pemda', 'created_by' => 1, 'updated_by' => 1, 'status_id' => $statusId],
            ['nama' => 'Lembaga Pendidikan', 'created_by' => 1, 'updated_by' => 1, 'status_id' => $statusId],
            ['nama' => 'NGO/Yayasan', 'created_by' => 1, 'updated_by' => 1, 'status_id' => $statusId],
            ['nama' => 'Internal', 'created_by' => 1, 'updated_by' => 1, 'status_id' => $statusId],
            ['nama' => 'Lainnya', 'created_by' => 1, 'updated_by' => 1, 'status_id' => $statusId],
        ];

        foreach ($data as $row) {
            DB::table('jenis_stakeholder_tjsl')->updateOrInsert(
                ['nama' => $row['nama']],
                $row
            );
        }
    }
}
