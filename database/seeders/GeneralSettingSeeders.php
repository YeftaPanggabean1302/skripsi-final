<?php

namespace Database\Seeders;

use App\Domain\TJSL\MasterData\Models\GeneralSetting;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use Illuminate\Database\Seeder;

class GeneralSettingSeeders extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Check if the status 'Aktif' already exists
        if (StatusTJSL::where('status', 'Aktif')->exists()) {
            // Status already exists, no need to create
        } else {
            StatusTJSL::create([
                'status' => 'Aktif',
                'created_by' => 1,
            ]);
        }

        // Check if the status Non-Aktif already exists
        if (StatusTJSL::where('status', 'Non-Aktif')->exists()) {
            // Status already exists, no need to create
        } else {
            StatusTJSL::create([
                'status' => 'Non-Aktif',
                'created_by' => 1,
            ]);
        }


        if (GeneralSetting::where('name', 'suratPernyataanMemerlukanPKS')->exists()) {
        } else {
            GeneralSetting::create([
                'name' => 'suratPernyataanMemerlukanPKS',
                'type' => 'string',
                'value' => '50000000',
                'created_by' => 1,
                'updated_by' => 1,
            ]);
        }
    }
}
