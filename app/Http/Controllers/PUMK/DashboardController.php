<?php

namespace App\Http\Controllers\PUMK;

use App\Domain\MasterData\Models\Location;
use App\Domain\PUMK\Dashboard\ProgressOutstandingModel;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsLocationsModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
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

        // Outstanding data
        $outstanding = $this->getDataOutStanding();

        // Get data settings
        $settingsMaps = DB::table('settings_pumk')->whereIn('name', ['google_maps_api_key', 'google_maps_api_id'])->get()->keyBy('name');

        $mapsKey = $settingsMaps->get('google_maps_api_key')->value ?? '';
        $mapsId = $settingsMaps->get('google_maps_api_id')->value ?? '';

        return Inertia::render('PUMK/Dashboard/Index', [
            "active" => $listRegion,
            "outstanding" => $outstanding,
            "mapsKey" => $mapsKey,
            "mapsId" => $mapsId
        ]);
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
        // Declare Variable
        $show = [
            "totalKota"     => 0,
            "totalMitra"    => 0,
            "jumlahDana"    => 0
        ];

        // Get Details
        $datas = MitraBinaanModels::query()
            ->select([
                "mitra_binaan_pumk.id",
                DB::raw("COUNT(DISTINCT mitra_binaan_details_pumk.id) as jumlah_mitra_binaan"), // Use DISTINCT to avoid counting duplicates
                DB::raw('COUNT(DISTINCT locations.city) as totalKota'),
            ])
            ->leftJoin("mitra_binaan_details_pumk", "mitra_binaan_pumk.id", "=", "mitra_binaan_details_pumk.id_mitra_binaan")
            ->leftJoin("lembaga_penyaluran_details_pumk", "mitra_binaan_pumk.id_lembaga_penyalur_details", "=", "lembaga_penyaluran_details_pumk.id")
            ->leftJoin("lembaga_penyaluran_pumk", "lembaga_penyaluran_pumk.id", "=", "lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id")
            ->leftJoin("lembaga_penyaluran_details_pumk_locations", "lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id", "=", "lembaga_penyaluran_details_pumk.id")
            ->leftJoin("locations", 'lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')
            ->groupBy([
                "mitra_binaan_pumk.id",
            ])->where("mitra_binaan_pumk.status", "selesai")->where("locations.province", $names)->get();

        if (empty($datas)) return [];

        // Serialize data
        foreach ($datas as $keyData => $valueData) :

            $show["totalKota"]  += (int)$valueData->totalKota;
            $show["totalMitra"] += (int)$valueData->jumlah_mitra_binaan;
            $show["jumlahDana"] += $valueData->mitraBinaanDetails->sum("jumlah_pembiayaan");

        endforeach;

        // Insert datas!
        return [
            "totalKota" => $show["totalKota"],
            "totalMitra" => $show["totalMitra"],
            "jumlahDana" => $this->formatThousand($show["jumlahDana"])
        ];
    }

    public function getDataOutStanding()
    {

        // Get Data All OutStanding
        $details = ProgressOutstandingModel::select([
            DB::raw('SUM(total_penyaluran) as tp'),
            DB::raw('SUM(outstanding) as outstanding'),
        ])->first();

        $latestUpdatedAt = ProgressOutstandingModel::select("updated_at")->orderBy('updated_at', 'desc')->first();

        // Get Total Percentage Paid by ( tp - outstanding )
        $paid = $details->tp - $details->outstanding;
        $percentage = round(($paid / (empty($details->tp) ? 1 : $details->tp)) * 100);

        $return =  [
            "tp"            => empty($details->tp) ? 0 : $details->tp,
            "outstanding"   => empty($details->outstanding) ? 0 : $details->outstanding,
            "paid"          => $paid,
            "percentage"    => $percentage,
            "latestUpdate"  => (empty($latestUpdatedAt->updated_at)) ? null : Carbon::parse($latestUpdatedAt->updated_at)->format('d F Y, H:i') . ' WIB'
        ];

        return $return;
    }
}
