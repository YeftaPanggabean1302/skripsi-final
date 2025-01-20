<?php

namespace Database\Seeders;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use App\Domain\PUMK\RekapPenyaluran\Models\RekapPenyaluranModels;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Auth;

class RekapPenyaluranSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $lembagaPenyalurDetails = LembagaPenyalurDetailsModels::whereNull('deleted_at')->get();
        foreach($lembagaPenyalurDetails as $lembagaPenyalurDetail):
            $rekapPenyaluran = RekapPenyaluranModels::where('id_lembaga_penyaluran_details_pumk', $lembagaPenyalurDetail->id)->first();
            if(!$rekapPenyaluran){
                $rekapPenyaluran = RekapPenyaluranModels::create([
                    "id_lembaga_penyaluran_details_pumk" => $lembagaPenyalurDetail->id,
                    "created_by" => $updated_by ?? 1,
                ]);
            }
            $rekapPenyaluran->update([
                'tanggal_mulai' => $lembagaPenyalurDetail->getTanggalMulai(),
                'tanggal_mulai_by' => $lembagaPenyalurDetail->getTanggalMulaiBy(),
                'update_terakhir' => $lembagaPenyalurDetail->getUpdateTerakhir(),
                'update_terakhir_by' => $lembagaPenyalurDetail->getUpdateTerakhirBy(),
                'status_terkini' => $lembagaPenyalurDetail->getStatusTerkini(),
                'tahapan_selanjutnya' => $lembagaPenyalurDetail->getTahapanSelanjutnya(),
            ]);
        endforeach;
    }
}
