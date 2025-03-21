<?php

namespace Database\Seeders;

use App\Domain\PUMK\MasterData\Models\Module;
use Illuminate\Database\Seeder;

class ModulesPumkSedeer extends Seeder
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

        Module::insert([
            array_merge(['name' => 'covenant'], $timestamp),
        ]);
    }
}
