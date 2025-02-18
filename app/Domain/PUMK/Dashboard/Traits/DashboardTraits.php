<?php

namespace App\Domain\PUMK\Dashboard\Traits;

use App\Domain\PUMK\Dashboard\ProgressOutstandingModel;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use App\Domain\PUMK\MasterData\Models\KartuAngsuran;
use Illuminate\Support\Facades\DB;

trait DashboardTraits
{

    public function outstandingUpdate()
    {
        // Get all lembaga penyalur
        $lembagaPenyalur = LembagaPenyalurDetailsModels::select(["tahun_penyaluran", DB::raw("SUM(jumlah_anggaran_pumk) as jumlah_anggaran")])
            ->groupBy("tahun_penyaluran")
            ->get();

        if (empty($lembagaPenyalur)) return;

        // Get All Listed Year on Lembaga Penyalur
        $listedYear = array_column($lembagaPenyalur->toArray(), "tahun_penyaluran");

        // Get All Kartu Angsuran not yet paid based on listedYear
        $kartuAngsuran = KartuAngsuran::whereIn("tahun", $listedYear)
            ->where("kartu_angsuran_pumk.status", "selesai")
            ->whereNotNull("jadwal_angsuran_pumk.tanggal_bayar")
            ->select([
                'tahun',
                DB::raw('SUM(jadwal_angsuran_pumk.total_bayar_ke_SMI) as total_bayar')
                // Next when Kartu Angsuran is Fixed is need to change to pokok not total bayar
            ])
            ->leftJoin('jadwal_angsuran_pumk', "kartu_angsuran_pumk.id", "=", "jadwal_angsuran_pumk.id_kartu_angsuran")
            ->groupBy('tahun') // Group by 'tahun' to aggregate results
            ->get();


        if (empty($kartuAngsuran)) return;

        // Indexes Kartu Angsuran
        $listedKartuAngsuran = array_column($kartuAngsuran->toArray(), "tahun");

        // Loops through data
        foreach ($listedYear as $keyYear => $valueYear) :

            // Prepare the data
            $totalPaid = 0;
            $totalPenyaluran = 0;

            // check if currentYear exist in Kartu Angsuran
            $searchIndexKartuAngsuran = array_search($valueYear, $listedKartuAngsuran);

            if($searchIndexKartuAngsuran !== FALSE):
                $totalPaid = $kartuAngsuran[$searchIndexKartuAngsuran]->total_bayar;
            endif;

            // Get Detail Total Penyaluran
            $totalPenyaluran = $lembagaPenyalur[$keyYear]->jumlah_anggaran;
            $outstanding = $totalPenyaluran - $totalPaid;

            $save = [
                "tahun_penyaluran" => $valueYear,
                "total_penyaluran" => $totalPenyaluran,
                "outstanding" => $outstanding,
                "created_by" => 1,
                "updated_by" => 1,
                "created_at" => date("Y-m-d H:i:s"),
                "updated_at" => date("Y-m-d H:i:s")
            ];

            ProgressOutstandingModel::updateOrCreate(['tahun_penyaluran' => $valueYear], $save);

        endforeach;
    }
}
