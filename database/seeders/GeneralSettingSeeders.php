<?php

namespace Database\Seeders;

use App\Domain\TJSL\MasterData\Models\GeneralSetting;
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
