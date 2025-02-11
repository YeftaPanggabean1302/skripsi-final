<?php

namespace Database\Seeders;

use App\Domain\PUMK\MasterData\Models\ApprovalStatus;
use Illuminate\Database\Seeder;

class ApprovalStatusesPumkSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $timestamp = [
            'created_at' => now(),
            'updated_at' => now(),
            'created_by' => 1,
            'updated_by' => 1,
        ];

        ApprovalStatus::insert([
            array_merge(['name' => 'Menunggu Persetujuan'], $timestamp),
            array_merge(['name' => 'Disetujui'], $timestamp),
            array_merge(['name' => 'Ditolak'], $timestamp),
        ]);
    }
}
