<?php

namespace Database\Seeders;

use App\Domain\PUMK\MasterData\Models\RequestStatus;
use Illuminate\Database\Seeder;

class RequestStatusesPumkSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $statuses = ['Menunggu Persetujuan', 'Terpenuhi', 'Ditolak', 'Belum Jatuh Tempo', 'Jatuh Tempo'];

        foreach ($statuses as $status) {
            RequestStatus::firstOrCreate([
                'name' => $status,
                'created_by' => 1,
                'updated_by' => 1,
            ]);
        }
    }
}
