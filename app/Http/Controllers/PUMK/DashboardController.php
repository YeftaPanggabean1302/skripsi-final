<?php

namespace App\Http\Controllers\PUMK;

use App\Domain\MasterData\Models\Location;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsLocationsModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class DashboardController extends Controller
{

    use NumbersFormat;

    public function index()
    {
        // Get List all Region base on status 'selesai' mitra binaan
        $listRegion = MitraBinaanModels::where("mitra_binaan_pumk.status", "selesai")
            ->leftJoin("lembaga_penyaluran_details_pumk", "mitra_binaan_pumk.id_lembaga_penyalur_details", "=", "lembaga_penyaluran_details_pumk.id")
            ->leftJoin("lembaga_penyaluran_pumk", "lembaga_penyaluran_pumk.id", "=", "lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id")
            ->leftJoin("lembaga_penyaluran_details_pumk_locations", "lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id", "=", "lembaga_penyaluran_details_pumk.id")
            ->leftJoin("locations", 'lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')
            ->select([
                DB::raw('DISTINCT province as name')
            ])->get()->toArray();

        return Inertia::render('PUMK/Dashboard/Index', ["active" => $listRegion]);
    }


    public function getTopoJsonIndonesia(): JsonResponse
    {

        $filePath = public_path("pumk_resource/maps/indonesia.topojson");

        // Check if the file exists
        if (!File::exists($filePath)) {
            return response()->json(['error' => 'File not found'], 404);
        }

        // Read the file contents
        $fileContents = File::get($filePath);

        // Return the contents as a JSON response
        return response()->json(json_decode($fileContents));
    }

    public function getDatasTooltip($names)
    {

        // Get Details
        $datas = MitraBinaanModels::query()
            ->select([
                "mitra_binaan_pumk.id",
                DB::raw("COUNT(DISTINCT mitra_binaan_details_pumk.id) as jumlah_mitra_binaan"), // Use DISTINCT to avoid counting duplicates
                DB::raw('COUNT(DISTINCT locations.city) as totalKota'),
                DB::raw("SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) as jumlahDana")
            ])
            ->leftJoin("mitra_binaan_details_pumk", "mitra_binaan_pumk.id", "=", "mitra_binaan_details_pumk.id_mitra_binaan")
            ->leftJoin("lembaga_penyaluran_details_pumk", "mitra_binaan_pumk.id_lembaga_penyalur_details", "=", "lembaga_penyaluran_details_pumk.id")
            ->leftJoin("lembaga_penyaluran_pumk", "lembaga_penyaluran_pumk.id", "=", "lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id")
            ->leftJoin("lembaga_penyaluran_details_pumk_locations", "lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id", "=", "lembaga_penyaluran_details_pumk.id")
            ->leftJoin("locations", 'lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')
            ->groupBy([
                "mitra_binaan_pumk.id",
            ])->where("locations.province", $names)->first();

        if (empty($datas)) return [];

        // Insert datas!
        return [
            "totalKota" => $datas->totalKota,
            "totalMitra" => $datas->jumlah_mitra_binaan,
            "jumlahDana" => $this->formatThousand($datas->jumlahDana)
        ];
    }
}
