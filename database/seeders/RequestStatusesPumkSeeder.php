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
        $timestamp = [
            'created_at' => now(),
            'updated_at' => now(),
            'created_by' => 1,
            'updated_by' => 1,
        ];

        RequestStatus::insert([
            array_merge(['name' => 'Menunggu Persetujuan'], $timestamp),
            array_merge(['name' => 'Terpenuhi'], $timestamp),
            array_merge(['name' => 'Ditolak'], $timestamp),
            array_merge(['name' => 'Belum Jatuh Tempo'], $timestamp),
        ]);
    }
}
