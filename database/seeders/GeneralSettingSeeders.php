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
                'type' => 'text',
                'value' => '50000000',
                'created_by' => 1,
                'updated_by' => 1,
            ]);
        }

        // covenant
        if (GeneralSetting::where('name', 'covenantNameSettings')->exists()) {
        } else {
            GeneralSetting::create([
                'name' => 'covenantNameSettings',
                'type' => 'option',
                'value' => json_encode([
                    'Laporan Monitoring Penyaluran Bantuan',
                    'Laporan Penyelesaian Kegiatan Serta Dokumentasi',
                    'Lainnya'
                ], JSON_UNESCAPED_UNICODE),
                'created_by' => 1,
                'updated_by' => 1,
            ]);
        }
        if (GeneralSetting::where('name', 'covenantDokumentTypeSettings')->exists()) {
        } else {
            GeneralSetting::create([
                'name' => 'covenantDokumentTypeSettings',
                'type' => 'option',
                'value' => json_encode([
                    'Laporan Monitoring',
                    'Laporan Akhir',
                    'Lainnya'
                ], JSON_UNESCAPED_UNICODE),
                'created_by' => 1,
                'updated_by' => 1,
            ]);
        }
    }
}
