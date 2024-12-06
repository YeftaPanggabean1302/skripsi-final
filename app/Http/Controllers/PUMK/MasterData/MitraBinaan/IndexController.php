<?php

namespace App\Http\Controllers\PUMK\MasterData\MitraBinaan;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsLocationsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanDetailModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\MasterData\Models\Location;
use App\Http\Controllers\Controller;
use App\MitraBinaanDetailsPumk;
use App\MitraBinaanPumk;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class IndexController extends Controller
{
    use NumbersFormat;
    use LogHistoryTraits;
    public function index()
    {
        return Inertia::render('PUMK/MasterData/MitraBinaan/Index');
    }

    // public function list(Request $request)
    // {
    //     $query = LembagaPenyalurModels::query()
    //     ->join('lembaga_penyaluran_details_pumk', function ($join) {
    //         $join->on('lembaga_penyaluran_pumk.id', '=', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id')
    //             ->whereNull('lembaga_penyaluran_details_pumk.deleted_at'); // Exclude soft-deleted rows in details
    //     })
    //     ->join('lembaga_penyaluran_details_pumk_locations', function ($join) {
    //         $join->on('lembaga_penyaluran_details_pumk.id', '=', 'lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id')
    //             ->whereNull('lembaga_penyaluran_details_pumk_locations.deleted_at'); // Exclude soft-deleted rows in locations mapping
    //     })
    //     ->join('locations', function ($join) {
    //         $join->on('lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')
    //             ->whereNull('locations.deleted_at'); // Exclude soft-deleted rows in locations
    //     })
    //     ->whereNull('lembaga_penyaluran_pumk.deleted_at') // Exclude soft-deleted rows in lembaga_penyaluran_pumk
    //     ->select(
    //         'lembaga_penyaluran_pumk.id',
    //         'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
    //         'lembaga_penyaluran_pumk.nama_pic',
    //         'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
    //         'lembaga_penyaluran_details_pumk.tahun_penyaluran',
    //         'locations.village',
    //         DB::raw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) as jumlah_penyaluran_pumk')
    //     )
    //     ->groupBy(
    //         'lembaga_penyaluran_pumk.id',
    //         'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
    //         'lembaga_penyaluran_pumk.nama_pic',
    //         'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
    //         'lembaga_penyaluran_details_pumk.tahun_penyaluran',
    //         'locations.village'
    //     );

    //     // Filter by search term if provided
    //     if ($request->has('search')) {
    //         $searchTerm = $request->input('search');

    //         // Filter by text fields directly
    //         $query->where(function ($q) use ($searchTerm) {
    //             $q->where('lembaga_penyaluran_pumk.nama_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
    //                 ->orWhere('lembaga_penyaluran_pumk.nama_pic', 'like', '%' . $searchTerm . '%')
    //                 ->orWhere('lembaga_penyaluran_pumk.alamat_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
    //                 ->orHavingRaw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) >= ?', [$searchTerm])
    //                 ->orWhere('lembaga_penyaluran_details_pumk.tahun_penyaluran', 'like', '%' . $searchTerm . '%')
    //                 ->orWhere('locations.village', 'like', '%' . $searchTerm . '%');
    //         });
    //     }

    //     $data = $query->orderBy("lembaga_penyaluran_pumk.id", "DESC")->paginate($request->get('per_page', 10));

    //     return [
    //         'data' => $data
    //     ];

    // }

    public function list(Request $request)
    {
        $locationSubQuery = DB::table('locations')
            ->join('lembaga_penyaluran_details_pumk_locations as loc', 'loc.locations_id', '=', 'locations.id')
            ->select(
                'loc.lembaga_penyaluran_details_pumk_id',
                DB::raw("STRING_AGG(locations.village, ', ') as wilayah")
            )
            ->whereNull('locations.deleted_at')
            ->groupBy('loc.lembaga_penyaluran_details_pumk_id');

        $subQuery = DB::table('lembaga_penyaluran_pumk')
            ->join('lembaga_penyaluran_details_pumk', function ($join) {
                $join->on('lembaga_penyaluran_pumk.id', '=', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id')
                    ->whereNull('lembaga_penyaluran_details_pumk.deleted_at');
            })
            ->join('lembaga_penyaluran_details_pumk_locations', function ($join) {
                $join->on('lembaga_penyaluran_details_pumk.id', '=', 'lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id')
                    ->whereNull('lembaga_penyaluran_details_pumk_locations.deleted_at');
            })
            ->join('locations', function ($join) {
                $join->on('lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')
                    ->whereNull('locations.deleted_at');
            })
            ->leftJoin('mitra_binaan_pumk', function ($join) {
                $join->on('lembaga_penyaluran_details_pumk.id', '=', 'mitra_binaan_pumk.id_lembaga_penyalur_details')
                    ->whereNull('mitra_binaan_pumk.deleted_at');
            })
            ->leftJoinSub($locationSubQuery, 'location_agg', function ($join) {
                $join->on('lembaga_penyaluran_details_pumk.id', '=', 'location_agg.lembaga_penyaluran_details_pumk_id');
            })
            ->whereNull('lembaga_penyaluran_pumk.deleted_at')
            ->select(
                'lembaga_penyaluran_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
                'lembaga_penyaluran_details_pumk.tahun_penyaluran',
                DB::raw('COALESCE(location_agg.wilayah, \'\') as wilayah'), // Concatenate villages
                DB::raw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) as jumlah_penyaluran_pumk'),
                DB::raw('COUNT(DISTINCT mitra_binaan_pumk.id_mitra_binaan) as jumlah_mitra_binaan')
            )
            ->groupBy(
                'lembaga_penyaluran_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
                'lembaga_penyaluran_details_pumk.tahun_penyaluran',
                'location_agg.wilayah'
            )
            ->having(DB::raw('COUNT(DISTINCT mitra_binaan_pumk.id_mitra_binaan)'), '>', 0);

        // Apply filtering in the subquery
        if ($request->has('search')) {
            $searchTerm = $request->input('search');
            $subQuery->where(function ($q) use ($searchTerm) {
                $q->where('lembaga_penyaluran_pumk.nama_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orWhere('lembaga_penyaluran_pumk.nama_pic', 'like', '%' . $searchTerm . '%')
                    ->orWhere('lembaga_penyaluran_pumk.alamat_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orWhere('lembaga_penyaluran_details_pumk.tahun_penyaluran', 'like', '%' . $searchTerm . '%')
                    ->orWhere('locations.village', 'like', '%' . $searchTerm . '%');
            });
        }

        // Wrap the subquery for pagination
        $query = DB::table(DB::raw("({$subQuery->toSql()}) as sub"))
            ->mergeBindings($subQuery) // Ensure bindings are applied correctly
            ->select('*')
            ->orderBy('id', 'DESC');

        // Apply pagination
        $data = $query->paginate($request->get('per_page', 10));

        // Return response
        return [
            'data' => $data
        ];

        // $subQuery = DB::table('lembaga_penyaluran_pumk')
        //     ->join('lembaga_penyaluran_details_pumk', function ($join) {
        //         $join->on('lembaga_penyaluran_pumk.id', '=', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id')
        //             ->whereNull('lembaga_penyaluran_details_pumk.deleted_at'); // Exclude soft-deleted rows in details
        //     })
        //     ->join('lembaga_penyaluran_details_pumk_locations', function ($join) {
        //         $join->on('lembaga_penyaluran_details_pumk.id', '=', 'lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id')
        //             ->whereNull('lembaga_penyaluran_details_pumk_locations.deleted_at'); // Exclude soft-deleted rows in locations mapping
        //     })
        //     ->join('locations', function ($join) {
        //         $join->on('lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')
        //             ->whereNull('locations.deleted_at'); // Exclude soft-deleted rows in locations
        //     })
        //     ->leftJoin('mitra_binaan_pumk', function ($join) {
        //         $join->on('lembaga_penyaluran_details_pumk.id', '=', 'mitra_binaan_pumk.id_lembaga_penyalur_details')
        //             ->whereNull('mitra_binaan_pumk.deleted_at'); // Exclude soft-deleted rows in mitra binaan
        //     })
        //     ->whereNull('lembaga_penyaluran_pumk.deleted_at') // Exclude soft-deleted rows in lembaga_penyaluran_pumk
        //     ->select(
        //         'lembaga_penyaluran_pumk.id',
        //         'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
        //         'lembaga_penyaluran_pumk.nama_pic',
        //         'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
        //         'lembaga_penyaluran_details_pumk.tahun_penyaluran',
        //         'locations.village',
        //         DB::raw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) as jumlah_penyaluran_pumk'),
        //         DB::raw('COUNT(DISTINCT mitra_binaan_pumk.id_mitra_binaan) as jumlah_mitra_binaan')
        //     )
        //     ->groupBy(
        //         'lembaga_penyaluran_pumk.id',
        //         'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
        //         'lembaga_penyaluran_pumk.nama_pic',
        //         'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
        //         'lembaga_penyaluran_details_pumk.tahun_penyaluran',
        //         'locations.village'
        //     );

        // // Apply filtering in the subquery
        // if ($request->has('search')) {
        //     $searchTerm = $request->input('search');
        //     $subQuery->where(function ($q) use ($searchTerm) {
        //         $q->where('lembaga_penyaluran_pumk.nama_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
        //             ->orWhere('lembaga_penyaluran_pumk.nama_pic', 'like', '%' . $searchTerm . '%')
        //             ->orWhere('lembaga_penyaluran_pumk.alamat_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
        //             ->orWhere('lembaga_penyaluran_details_pumk.tahun_penyaluran', 'like', '%' . $searchTerm . '%')
        //             ->orWhere('locations.village', 'like', '%' . $searchTerm . '%');
        //     });
        // }

        // // Wrap the subquery for pagination
        // $query = DB::table(DB::raw("({$subQuery->toSql()}) as sub"))
        //     ->mergeBindings($subQuery) // Ensure bindings are applied correctly
        //     ->select('*')
        //     ->orderBy('id', 'DESC');

        // // Apply pagination
        // $data = $query->paginate($request->get('per_page', 10));

        // // dd($data);
        // return [
        //     'data' => $data
        // ];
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

    public function store(Request $request)
    {
        $formData = $request->input("form");
        $details = $request->input("detail");
        $status = $request->input("status");
        $curUser = Auth::user();

        DB::beginTransaction();

        try {
           
            foreach ($details as $detail) {
                $saveDetail = [
                    "lembaga_penyaluran_pumk_id" => $formData["lembaga_penyaluran_details_id"],
                    "nama_mitra_binaan" => $detail["nama_mitra_binaan"],
                    "nik" => $detail["nik"],
                    "alamat_mitra_binaan" => $detail["alamat"],
                    "nomor_telepon" => $detail["nomor_telepon"],
                    "jenis_usaha" => $detail["jenis_usaha"],
                    "id_sektor_penyaluran" => (int) $detail["sektor_penyaluran"],
                    "jumlah_pembiayaan" => (int)$detail["jumlah_pembiayaan"],
                    // "id_lembaga_penyalur_details" => $detail["lembaga_penyaluran_details_id"],
                    // "created_by" => $curUser->id,
                    // "updated_by" => $curUser->id,
                    "created_at" => now(),
                ];

                // Save detail record and get the ID
                $savedDetail = MitraBinaanDetailModels::create($saveDetail);

                $pumkRecord = MitraBinaanModels::firstOrNew([
                    'id_mitra_binaan' => $formData["lembaga_penyaluran_details_id"],
                ]);

                // Update the id_mitra_binaan_details column with the new detail ID
                $pumkRecord->id_mitra_binaan_details = $savedDetail->id_mitra_binaan_details;
                $pumkRecord->id_lembaga_penyalur_details = $formData['lembaga_penyaluran_details_id'] ?? null;
                $pumkRecord->status = $status;
                $pumkRecord->created_at = $pumkRecord->exists ? $pumkRecord->created_at : now(); // Retain original creation date if exists
                $pumkRecord->updated_at = now();

                // Save the updated or new record
                $pumkRecord->save();
                // dd($detailss);
                // $detailIds[] = $savedDetail->id_mitra_binaan_details;

                // $savedDetail = MitraBinaanDetailModels::create($saveDetail);
            }

            $detailsss = MitraBinaanModels::where('id_mitra_binaan_details', null)->get();

            foreach ($detailsss as $detail){
                $detail->delete();
                $detail->save();
            }
            // Insert into mitra_binaan_pumk table using the detail IDs
            // dd($detailIds);
            // foreach ($detailIds as $detailId) {
            //     DB::table('mitra_binaan_pumk')
            //     ->where('id_mitra_binaan', $savedLembaga->id) // Target the record to update
            //     ->update([
            //         // "id_mitra_binaan" => $savedLembaga->id,
            //         "id_lembaga_penyalur_details" => $formData["lembaga_penyaluran_details_id"],
            //         "status" => $status,
            //         "id_mitra_binaan_details" => $detailId,
            //         "created_at" => now(),
            //         "updated_at" => now(),
            //     ]);
            // }

            // Save Log
            $saveLog = $this->saveLog('mitra_binaan_pumk', $pumkRecord->id_mitra_binaan, "create new record status : " . $status, 1);

            // Commit Transaction
            DB::commit();

            return redirect()->route("pumk.mitra-binaan.index")->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            // Rollback Transaction
            dd($th->getMessage(), $th->getTrace());
            DB::rollback();
            Log::error('Error saving Mitra Binaan: ' . $th->getMessage());
            return redirect()->route('pumk.mitra-binaan.index')->with('error', 'Something went wrong!');
        }
    }
    public function detail($id)
    {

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
            ->where('id_mitra_binaan', $id)
            ->first();

        $parentsData = LembagaPenyalurModels::where('id', $id)->first();
        // $parentsData = LembagaPenyalurModels::where('id', $id)->first();

        // Check if the record exists
        if (empty($details)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }

        $detailObject = $parentsData->lembaga_penyaluran_details;
        foreach ($detailObject as $keyDetails => $valueDetails) {

            // Accumulate tahun_penyaluran
            // if (!in_array($valueDetails->tahun_penyaluran, $parentsData->tahun_penyaluran)) {
            $parentsData->tahun_penyaluran = $valueDetails->tahun_penyaluran;
            // }

            // Accumulate jumlah_anggaran_pumk
            $parentsData->jumlah_anggaran_pumk += $valueDetails->jumlah_anggaran_pumk;

            foreach ($valueDetails->lembaga_penyaluran_details_location as $keyLoc => $valueLoc) {

                // Get location details
                $locationDetails = $valueLoc->locations;

                // Ensure the province is not added more than once
                // if (!in_array($locationDetails->province, array_column($parentsData->provinsi_penyaluran, 'province'))) {
                // $parentsData->provinsi_penyaluran= ['province' => $locationDetails->province];
                $parentsData->provinsi_penyaluran = $locationDetails->province;
                // }

                // Ensure the city is not added more than once
                // if (!in_array($locationDetails->city, array_column($parentsData->wilayah_penyaluran, 'city'))) {
                // $parentsData->wilayah_penyaluran= ['city' => $locationDetails->city];
                $parentsData->wilayah_penyaluran =  $locationDetails->city;
                // }
            }
        }
        // Format the data for response
        $formattedDetails = [
            'id' => $id,
            'tahun_penyaluran' => $details->lembagaPenyalurDetails->tahun_penyaluran ?? null,
            'nama_lembaga_penyalur' => $details->lembagaPenyalur->nama_lembaga_penyalur ?? null,
            'jumlah_anggaran_pumk' => $details->lembagaPenyalurDetails->jumlah_anggaran_pumk ?? 0,
            // Accessing the related locations
            // 'wilayah_penyaluran' => $parentsData->provinsi_penyaluran= $locationDetails->province." ".$parentsData->wilayah_penyaluran,
            'wilayah_penyaluran' => $parentsData->wilayah_penyaluran,
        ];
        // Render the Inertia view with the fetched data
        return Inertia::render("PUMK/MasterData/MitraBinaan/Detail", [
            "details" => $formattedDetails,
        ]);
    }

    public function list_detail($id)
    {
        $id = 3;
        if (empty($id)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }

        // Fetch the details of Mitra Binaan along with its associated details
        $details = MitraBinaanModels::with([
            'mitraBinaanDetails.sektorPenyaluran' // Eager load sektor penyaluran
        ])
            ->where('id_mitra_binaan', $id) // Filter by the provided ID
            ->first();

        // Check if the record exists
        if (empty($details)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }
        // dd($details);
        // Format the data to include only the required fields
        $formattedDetails = $details->mitraBinaanDetails->map(function ($detail) use ($id) {
            return [
                'id' => $detail->id_mitra_binaan_details,
                // 'id'=>$id,
                'nama_mitra_binaan' => $detail->nama_mitra_binaan,
                'nik' => $detail->nik,
                'alamat_mitra_binaan' => $detail->alamat_mitra_binaan,
                'nomor_telepon' => $detail->nomor_telepon,
                'jenis_usaha' => $detail->jenis_usaha,
                // 'sektor_penyaluran' => $detail->id_sektor_penyaluran, // Adjust if you need a name instead of an ID
                'sektor_penyaluran' => $detail->sektorPenyaluran->nama_sektor_penyaluran ?? 'N/A', // Get name or default
                'jumlah_pembiayaan' => $detail->jumlah_pembiayaan,
            ];
        });

        // Render the Inertia view with the fetched data
        return [
            'data' => [
                'data' => $formattedDetails
            ]
        ];
        // return  response()->json($formattedDetails, 200);
    }
    public function list_mitra($id)
    {
        if (empty($id)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }

        // Fetch the details from mitra_binaan_pumk and join mitra_binaan_details_pumk
        $details = DB::table('mitra_binaan_pumk')
            ->join('mitra_binaan_details_pumk', 'mitra_binaan_pumk.id_mitra_binaan_details', '=', 'mitra_binaan_details_pumk.id_mitra_binaan_details')
            ->where('mitra_binaan_pumk.id_lembaga_penyalur_details', $id)
            // ->where('mitra_binaan_pumk.id_mitra_binaan', $id)
            ->select(
                'mitra_binaan_details_pumk.nama_mitra_binaan',
                'mitra_binaan_details_pumk.nik',
                'mitra_binaan_details_pumk.alamat_mitra_binaan',
                'mitra_binaan_details_pumk.nomor_telepon',
                'mitra_binaan_details_pumk.jenis_usaha',
                'mitra_binaan_details_pumk.id_sektor_penyaluran',
                'mitra_binaan_details_pumk.jumlah_pembiayaan',
            )
            ->paginate(1000); // Limit to 10 items per page

        // Check if the record exists
        if ($details->isEmpty()) {
            return redirect()->route("pumk.mitra-binaan.index");
        }

        // Return the data in a JSON response
        return response()->json($details, 200);
    }

    public function edit($id)
    {
        // get Details data
        $parentsData = LembagaPenyalurModels::where('id', $id)->first();
        $tables = [];

        if (empty($parentsData)) return redirect()->route("pumk.mitra-binaaan.index");

        // Initialize arrays for new fields
        $parentsData->provinsi_penyaluran = '';
        $parentsData->wilayah_penyaluran = '';
        $parentsData->jumlah_anggaran_pumk = 0;
        $parentsData->tahun_penyaluran = '';

        // Serialize tables details
        $detailObject = $parentsData->lembaga_penyaluran_details;

        foreach ($detailObject as $keyDetails => $valueDetails) {

            // Accumulate tahun_penyaluran
            // if (!in_array($valueDetails->tahun_penyaluran, $parentsData->tahun_penyaluran)) {
            $parentsData->tahun_penyaluran = $valueDetails->tahun_penyaluran;
            // }

            // Accumulate jumlah_anggaran_pumk
            $parentsData->jumlah_anggaran_pumk += $valueDetails->jumlah_anggaran_pumk;

            foreach ($valueDetails->lembaga_penyaluran_details_location as $keyLoc => $valueLoc) {

                // Get location details
                $locationDetails = $valueLoc->locations;

                // Ensure the province is not added more than once
                // if (!in_array($locationDetails->province, array_column($parentsData->provinsi_penyaluran, 'province'))) {
                // $parentsData->provinsi_penyaluran= ['province' => $locationDetails->province];
                $parentsData->provinsi_penyaluran = $locationDetails->province;
                // }

                // Ensure the city is not added more than once
                // if (!in_array($locationDetails->city, array_column($parentsData->wilayah_penyaluran, 'city'))) {
                // $parentsData->wilayah_penyaluran= ['city' => $locationDetails->city];
                $parentsData->wilayah_penyaluran =  $locationDetails->city;
                // }
            }
        }

        // Format jumlahAnggaran
        $parentsData->jumlah_anggaran_pumk = $this->formatThousand($parentsData->jumlah_anggaran_pumk);

        // Fetch additional details using list_detail logic
        $listDetails = MitraBinaanModels::with(['mitraBinaanDetails.sektorPenyaluran'])
            ->where('id_mitra_binaan', $id + 1) // Adjust ID as needed
            ->first();
        // dd($listDetails);
        if (!empty($listDetails)) {
            $formattedDetails = $listDetails->mitraBinaanDetails->map(function ($detail) {
                return [
                    'id' => $detail->id_mitra_binaan_details,
                    'nama_mitra_binaan' => $detail->nama_mitra_binaan,
                    'nik' => $detail->nik,
                    'alamat' => $detail->alamat_mitra_binaan,
                    'nomor_telepon' => $detail->nomor_telepon,
                    'jenis_usaha' => $detail->jenis_usaha,
                    'sektor_penyaluran' => $detail->sektorPenyaluran->nama_sektor_penyaluran ?? 'N/A',
                    'jumlah_pembiayaan' => $detail->jumlah_pembiayaan,
                ];
            });

            // Insert into tables
            $tables = $formattedDetails->toArray();
        }

        // // Serialize tables details
        // $detailObject  = $parentsData->lembaga_penyaluran_details;

        // foreach ($detailObject as $keyDetails => $valueDetails) :

        //     $tables[$keyDetails]["id"]                  = $valueDetails->id;
        //     // $tables[$keyDetails]["active"]              = (empty($valueDetails->assessment_pumk->id)) ? false : true;
        //     $tables[$keyDetails]["tahunPenyaluran"]     = $valueDetails->tahun_penyaluran;
        //     $tables[$keyDetails]["jumlahAnggaran"]      =  $this->formatThousand($valueDetails->jumlah_anggaran_pumk);
        //     $tables[$keyDetails]["wilayahPenyaluran"]   = [];
        //     $tables[$keyDetails]["provinsiPenyaluran"]  = [];

        //     foreach ($valueDetails->lembaga_penyaluran_details_location as $keyLoc => $valueLoc) :

        //         // Get locations details
        //         $locationDetails = $valueLoc->locations;

        //         // Ensure the province is not added more than once for the same keyDetails
        //         if (!in_array($locationDetails->province, array_column($tables[$keyDetails]["provinsiPenyaluran"], 'province'))) {
        //             // Add the province if not already present
        //             $tables[$keyDetails]["provinsiPenyaluran"][] = ['province' => $locationDetails->province];
        //         }

        //         // Ensure the city is not added more than once for the same keyDetails
        //         if (!in_array($locationDetails->city, array_column($tables[$keyDetails]["wilayahPenyaluran"], 'city'))) {
        //             // Add the city if not already present
        //             $tables[$keyDetails]["wilayahPenyaluran"][] = ['city' => $locationDetails->city];
        //         }
        //     endforeach;

        // endforeach;
        // dd($tables);
        // dd($parentsData);
        return Inertia::render('PUMK/MasterData/MitraBinaan/Edit', [
            "forms" => $parentsData,
            "table" => $tables
        ]);
    }

    public function update(Request $request)
    {
        $formsData = $request->input("form");
        $details = $request->input("detail");
        $idParents = $formsData['id'];
        // $idParents = $request->input("id");
        $status = $request->input("status");
        $curUser = Auth::user();

        $saveData = [];
        $saveDetails = [];
        $activeData = [];
        $updateAssessment = [];
        // dd($formsData);
        // Save main form data
        $saveData = [
            "id_mitra_binaan" => $formsData['id'],
            "id_lembaga_penyalur_details" => isset($formsData["nama_lembaga"]["0"]["value"])
                ? $formsData["nama_lembaga"]["0"]["value"]
                : null, // Default to null if not found
            // "alamat_lembaga_penyalur" => $formsData["alamat_lembaga_penyalur"],
            "status" => $status,
            "updated_by" => $curUser->id,
            "updated_at" => now(),
        ];

        // dd($details);
        foreach ($details as $keyDetails => $valueDetails) {
            // Check required fields
            if (empty($valueDetails["nama_mitra_binaan"])) {
                return redirect()->back()->with('error', 'Required fields are missing!');
            }

            $saveDetails[$keyDetails] = [
                "id" => $valueDetails["id"],
                "lembaga_penyaluran_pumk_id" => $idParents,
                "nama_mitra_binaan" => $valueDetails["nama_mitra_binaan"],
                "nik" => $valueDetails["nik"],
                "alamat" => $valueDetails["alamat"],
                "nomor_telepon" => $valueDetails["nomor_telepon"],
                "jenis_usaha" => $valueDetails["jenis_usaha"],
                "sektor_penyaluran" => $valueDetails["sektor_penyaluran"],
                "jumlah_pembiayaan" => $this->parseToDecimal($valueDetails["jumlah_pembiayaan"]),
                "created_by" => $curUser->id,
                "updated_by" => $curUser->id,
                "created_at" => now(),
                "updated_at" => now(),
            ];

            if ($valueDetails["id"] != 0) $activeData[] = $valueDetails["id"];
        }

        DB::beginTransaction();
        try {
            // Update main record
            // dd($idParents);
            $parentRecord = LembagaPenyalurModels::findOrFail($idParents);
            // dd($parentRecord);
            $parentRecord->update($saveData);
            // dd($saveData);
            // Delete unused child records
            $existingIds = $parentRecord->lembaga_penyaluran_details()->pluck('id')->toArray();
            $inactiveIds = array_diff($existingIds, $activeData);

            LembagaPenyalurDetailsModels::whereIn('id', $inactiveIds)->delete();

            // Update or create new details
            foreach ($saveDetails as $detail) {
                if ($detail["id"] > 0) {
                    LembagaPenyalurDetailsModels::where("id", $detail["id"])->update($detail);
                } else {
                    LembagaPenyalurDetailsModels::create($detail);
                }
            }

            DB::commit();
            return redirect()->route('pumk.lembaga-penyalur.masterdata')->with('success', 'Data updated successfully!');
        } catch (\Throwable $e) {
            DB::rollback();
            Log::error('Error updating Lembaga Penyalur: ' . $e->getMessage());
            return redirect()->back()->with('error', 'An error occurred!');
        }
    }

    public function delete($id)
    {
        DB::beginTransaction();

        try {
            // Find all `id_mitra_binaan` records associated with the given `id_lembaga_penyalur_details`
            $mitraBinaanIds = DB::table('mitra_binaan_pumk')
                ->where('id_lembaga_penyalur_details', $id)
                ->pluck('id_mitra_binaan');

            // dd($mitraBinaanIds);
            // If no related `id_mitra_binaan` is found, return false
            if ($mitraBinaanIds->isEmpty()) {
                return false;
            }

            // Delete all Mitra Binaan records in bulk
            MitraBinaanModels::whereIn('id', $mitraBinaanIds)->delete();

            DB::commit();

            return true;
        } catch (\Throwable $th) {
            // Rollback the transaction in case of an error
            DB::rollBack();
            return false;
        }
    }
}
