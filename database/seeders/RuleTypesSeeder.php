<?php

namespace Database\Seeders;

use App\Domain\PUMK\MasterData\Models\RuleType;
use Illuminate\Database\Seeder;

class RuleTypesSeeder extends Seeder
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

        RuleType::insert([
            array_merge(['name' => 'Sama Dengan'], $timestamp),
            array_merge(['name' => 'Lebih Besar'], $timestamp),
            array_merge(['name' => 'Lebih Kecil'], $timestamp),
        ]);
    }
}
