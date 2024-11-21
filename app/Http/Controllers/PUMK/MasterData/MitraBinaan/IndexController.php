<?php

namespace App\Http\Controllers\PUMK\MasterData\MitraBinaan;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanDetailModels;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class IndexController extends Controller
{
    public function index()
    {
        return Inertia::render('PUMK/MasterData/MitraBinaan/Index');
    }

    public function list(Request $request)
    {
        $query = LembagaPenyalurModels::query()
        ->join('lembaga_penyaluran_details_pumk', function ($join) {
            $join->on('lembaga_penyaluran_pumk.id', '=', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id')
                ->whereNull('lembaga_penyaluran_details_pumk.deleted_at'); // Exclude soft-deleted rows in details
        })
        ->join('lembaga_penyaluran_details_pumk_locations', function ($join) {
            $join->on('lembaga_penyaluran_details_pumk.id', '=', 'lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id')
                ->whereNull('lembaga_penyaluran_details_pumk_locations.deleted_at'); // Exclude soft-deleted rows in locations mapping
        })
        ->join('locations', function ($join) {
            $join->on('lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')
                ->whereNull('locations.deleted_at'); // Exclude soft-deleted rows in locations
        })
        ->whereNull('lembaga_penyaluran_pumk.deleted_at') // Exclude soft-deleted rows in lembaga_penyaluran_pumk
        ->select(
            'lembaga_penyaluran_pumk.id',
            'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
            'lembaga_penyaluran_pumk.nama_pic',
            'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
            'lembaga_penyaluran_details_pumk.tahun_penyaluran',
            'locations.village',
            DB::raw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) as jumlah_penyaluran_pumk')
        )
        ->groupBy(
            'lembaga_penyaluran_pumk.id',
            'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
            'lembaga_penyaluran_pumk.nama_pic',
            'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
            'lembaga_penyaluran_details_pumk.tahun_penyaluran',
            'locations.village'
        );
    
        // Filter by search term if provided
        if ($request->has('search')) {
            $searchTerm = $request->input('search');
        
            // Filter by text fields directly
            $query->where(function ($q) use ($searchTerm) {
                $q->where('lembaga_penyaluran_pumk.nama_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orWhere('lembaga_penyaluran_pumk.nama_pic', 'like', '%' . $searchTerm . '%')
                    ->orWhere('lembaga_penyaluran_pumk.alamat_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orHavingRaw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) >= ?', [$searchTerm])
                    ->orWhere('lembaga_penyaluran_details_pumk.tahun_penyaluran', 'like', '%' . $searchTerm . '%')
                    ->orWhere('locations.village', 'like', '%' . $searchTerm . '%');
            });
        }
        
        $data = $query->orderBy("lembaga_penyaluran_pumk.id", "DESC")->paginate($request->get('per_page', 10));
        
        return [
            'data' => $data
        ];
    
    }
    
    public function create()
    {
        // $availAssesment = [];

        // Get Assessment base on memo penyalur that has been done / status ( Selesai )
        // $alreadyUsed = MitraBinaanModels::pluck("assessment_pumk_id")->toArray();
        // $validAssessmentId = VerifikasiModels::where("status", "!=", "draft")->pluck("assessment_pumk_id")->toArray();

        // Merge
        // $canUsedId = array_diff($validAssessmentId, $alreadyUsed);
        // $canUsedId = array_values(array_unique(array_merge($alreadyUsed, $validAssessmentId)));

        // $availAssesment = Assessment::whereIn("id", $canUsedId)->get(['id', 'nama_file_assessment']);

        return Inertia::render("PUMK/MasterData/MitraBinaan/Create");
    }

    public function detail($id)
    {

        // if (empty($id)) :
        //     return redirect()->route("pumk.mitra-binaan.index");
        // endif;

        // // Get Detail PUMK
        // // $details = LembagaPenyalurModels::where("id", $id)->first();
        // $details = MitraBinaanModels::with('mitraBinaanDetails')->get();
        // $mitraDetails = MitraBinaanDetailModels::with('mitraBinaanPumk')->get();
        // // dd($mitraDetails);
        // if (empty($details)) :
        //     return redirect()->route("pumk.mitra-binaan.index");
        // endif;

        // return Inertia::render("PUMK/MasterData/MitraBinaan/Detail", [
        //     "details" => $details
        // ]);

        if (empty($id)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }
    
        // Fetch the details of Mitra Binaan with related Lembaga Penyalur and other necessary fields
        // $details = MitraBinaanModels::with(['mitraBinaanDetails', 'lembagaPenyalurDetails'])
        //     ->where('id_mitra_binaan', $id+"1")
        //     ->first();
        $details = MitraBinaanModels::with([
            'lembagaPenyalurDetails', 
            'lembagaPenyalur', 
            // 'lembagaPenyaluranLocations' // Use the defined relationship name
        ])
        ->where('id_mitra_binaan', $id + 1)
        ->first();

    // Check if the record exists
    if (empty($details)) {
        return redirect()->route("pumk.mitra-binaan.index");
    }

    // Format the data for response
    $formattedDetails = [
        'id' => $id,
        'tahun_penyaluran' => $details->lembagaPenyalurDetails->tahun_penyaluran ?? null,
        'nama_lembaga_penyalur' => $details->lembagaPenyalur->nama_lembaga_penyalur ?? null,
        'jumlah_anggaran_pumk' => $details->lembagaPenyalurDetails->jumlah_anggaran_pumk ?? 0,
        // Accessing the related locations
        // 'wilayah_penyaluran' => $details->locations->pluck('pivot.wilayah_penyaluran')->first() ?? null,
    ];    
        // Render the Inertia view with the fetched data
        return Inertia::render("PUMK/MasterData/MitraBinaan/Detail", [
            "details" => $formattedDetails,
        ]);
    }

    public function list_detail($id)
    {
        if (empty($id)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }
    
        // Fetch the details of Mitra Binaan along with its associated details
        $details = MitraBinaanModels::with(['mitraBinaanDetails' => function ($query) {
            $query->paginate(10); // Limit to 10 items per page
        }])
            ->where('id_mitra_binaan', $id+1) // Filter by the provided ID
            ->first();
    
        // Check if the record exists
        if (empty($details)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }
    
        // Format the data to include only the required fields
        $formattedDetails = $details->mitraBinaanDetails->map(function ($detail) {
            return [
                'nama_mitra_binaan' => $detail->nama_mitra_binaan,
                'nik' => $detail->nik,
                'alamat_mitra_binaan' => $detail->alamat_mitra_binaan,
                'nomor_telepon' => $detail->nomor_telepon,
                'jenis_usaha' => $detail->jenis_usaha,
                'sektor_penyaluran' => $detail->id_sektor_penyaluran, // Adjust if you need a name instead of an ID
                'jumlah_pembiayaan' => $detail->jumlah_pembiayaan,
            ];
        });
    
        // Render the Inertia view with the fetched data
        return  response()->json($formattedDetails, 200);
    }
}
