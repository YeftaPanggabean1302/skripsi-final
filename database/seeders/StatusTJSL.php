<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class StatusTJSL extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $statusTjsl = [
            ['status' => 'Baru', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Draft', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Diproses', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Selesai', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Disetujui', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Ditolak', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Survei', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Tidak Survei', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Menunggu Persetujuan', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Sudah Di Tanda Tangan', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Aktif', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Non-Aktif', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Belum Jatuh Tempo', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Jatuh Tempo', 'created_by' => 1, 'created_at' => now()],
            ['status' => 'Terpenuhi', 'created_by' => 1, 'created_at' => now()],
        ];

        foreach ($statusTjsl as $status) {
            DB::table('status_tjsl')->updateOrInsert(
                ['status' => $status['status']],
                [
                    'created_by' => $status['created_by'],
                    'created_at' => $status['created_at'],
                    'updated_at' => now(),
                ]
            );
        }
    }
}
