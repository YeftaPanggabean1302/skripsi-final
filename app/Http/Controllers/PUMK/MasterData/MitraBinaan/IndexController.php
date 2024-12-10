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
use App\Domain\PUMK\MasterData\Models\SektorPenyalurModels;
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
                'lembaga_penyaluran_details_pumk.id as id_lembaga_penyalur_details',
                DB::raw('COALESCE(location_agg.wilayah, \'\') as wilayah'), // Concatenate villages
                DB::raw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) as jumlah_penyaluran_pumk'),
                DB::raw('COUNT(DISTINCT mitra_binaan_pumk.id_mitra_binaan) as jumlah_mitra_binaan'),
                DB::raw('MAX(mitra_binaan_pumk.status) as status'),
            )
            ->groupBy(
                'lembaga_penyaluran_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
                'lembaga_penyaluran_details_pumk.tahun_penyaluran',
                'lembaga_penyaluran_details_pumk.id',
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
                    ->orWhere('locations.village', 'like', '%' . $searchTerm . '%')
                    ->orWhereExists(function ($query) use ($searchTerm) {
                        $query->select(DB::raw(1))
                            ->from('mitra_binaan_details_pumk')
                            ->whereColumn('mitra_binaan_details_pumk.id_mitra_binaan_details', 'mitra_binaan_pumk.id_mitra_binaan_details')
                            ->where(function ($query) use ($searchTerm) {
                                $query->where('mitra_binaan_details_pumk.nama_mitra_binaan', 'like', '%' . $searchTerm . '%')
                                    ->orWhere('mitra_binaan_details_pumk.nik', 'like', '%' . $searchTerm . '%')
                                    ->orWhere('mitra_binaan_details_pumk.alamat_mitra_binaan', 'like', '%' . $searchTerm . '%')
                                    ->orWhere('mitra_binaan_details_pumk.jenis_usaha', 'like', '%' . $searchTerm . '%');
                            });
                    });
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
                    "jumlah_pembiayaan" => $this->parseToDecimal($detail["jumlah_pembiayaan"]),
                    // "id_lembaga_penyalur_details" => $detail["lembaga_penyaluran_details_id"],
                    // "created_by" => $curUser->id,
                    // "updated_by" => $curUser->id,
                    "created_at" => now(),
                ];
                // Save detail record and get the ID
                $savedDetail = MitraBinaanDetailModels::create($saveDetail);
                $pumkRecord = new MitraBinaanModels();
                // dd($formData);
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

            $detailTable = MitraBinaanModels::where('id_mitra_binaan_details', null)->get();
            // $detailTable = MitraBinaanModels::where('id_mitra_binaan_details', null)->update();

            foreach ($detailTable as $detail) {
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
        $idLembagaPenyaluranDetails = null;

        if (empty($id)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }
        // $details = MitraBinaanModels::with([
        //     'lembagaPenyalurDetails',
        //     'lembagaPenyalur',
        //     // 'lembagaPenyaluranLocations' // Use the defined relationship name
        // ])
        //     ->where('id_mitra_binaan', $id)
        //     ->first();
        // Fetch the details of Mitra Binaan with related Lembaga Penyalur and other necessary fields
        // $details = MitraBinaanModels::with(['mitraBinaanDetails', 'lembagaPenyalurDetails'])
        //     ->where('id_mitra_binaan', $id+"1")
        //     ->first();
        $lembagaPenyaluranDetails = DB::table('lembaga_penyaluran_details_pumk')
        ->where('id', $id) // Use the given $id to filter the record
        ->first();

        $parentsData = LembagaPenyalurModels::where('id', $lembagaPenyaluranDetails->lembaga_penyaluran_pumk_id)->first();
        // dd($lembagaPenyaluranDetails);x
        
        // Check if the record exists
        if (empty($parentsData)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }
        $detailObject = $parentsData->lembaga_penyaluran_details;
        foreach ($detailObject as $keyDetails => $valueDetails) {
            // dump($valueDetails);

            if ($idLembagaPenyaluranDetails === null) {
                $idLembagaPenyaluranDetails = $valueDetails->id;
            }
            // Accumulate tahun_penyaluran
            // if (!in_array($valueDetails->tahun_penyaluran, $parentsData->tahun_penyaluran)) {
            $parentsData->tahun_penyaluran = $lembagaPenyaluranDetails->tahun_penyaluran;
            // dd($parentsData);
            // }

            // Accumulate jumlah_anggaran_pumk
            $parentsData->jumlah_anggaran_pumk += $valueDetails->jumlah_anggaran_pumk;
            foreach ($valueDetails->lembaga_penyaluran_details_location as $keyLoc => $valueLoc) {
                
                // Get location details
                $locationDetails = $valueLoc->locations;
                if ($locationDetails) {
                    // Collect province and city into arrays
                    $provinsiList[] = $locationDetails->province;
                    $wilayahList[] = $locationDetails->city;
                }
                // // Ensure the province is not added more than once
                // // if (!in_array($locationDetails->province, array_column($parentsData->provinsi_penyaluran, 'province'))) {
                // // $parentsData->provinsi_penyaluran= ['province' => $locationDetails->province];
                // $parentsData->provinsi_penyaluran = $locationDetails->province;
                // // }
                
                // // Ensure the city is not added more than once
                // // if (!in_array($locationDetails->city, array_column($parentsData->wilayah_penyaluran, 'city'))) {
                //     // $parentsData->wilayah_penyaluran= ['city' => $locationDetails->city];
                //     $parentsData->wilayah_penyaluran =  $locationDetails->city;
                // // }
            }
            // dump( $parentsData->provinsi_penyaluran);
        }
        // dd($parentsData);
        // die;
        $parentsData->provinsi_penyaluran = implode(', ', array_unique($provinsiList));
        $parentsData->wilayah_penyaluran = implode(', ', array_unique($wilayahList));

        // Fetch the mitra binaan status
        $mitraBinaan = DB::table('mitra_binaan_pumk')
        ->where('id_lembaga_penyalur_details', $id)
        ->whereNull('deleted_at')
        ->select('status')
        ->first();

        if ($mitraBinaan) {
            $status = $mitraBinaan->status;
        }
        // dd($parentsData);
        // Format the data for response

            // dd($parentsData);
        $formattedDetails = [
            'id' => $id,
            'nama_lembaga_penyalur' => $parentsData->nama_lembaga_penyalur ?? null,
            'id_lembaga_penyaluran_details' => $id,
            'tahun_penyaluran' => $parentsData->tahun_penyaluran,
            'status' => $status,
            'jumlah_anggaran_pumk' => $parentsData->jumlah_anggaran_pumk,
            // Accessing the related locations
            // 'wilayah_penyaluran' => $parentsData->provinsi_penyaluran= $locationDetails->province." ".$parentsData->wilayah_penyaluran,
            'wilayah_penyaluran' => $parentsData->wilayah_penyaluran,
        ];
        // dd($formattedDetails);
        // $this->list_detail($parentsData->lembaga_penyaluran_pumk_id);
        // Render the Inertia view with the fetched data
        return Inertia::render("PUMK/MasterData/MitraBinaan/Detail", [
            "details" => $formattedDetails,
        ]);
    }

    public function list_detail($id)
    {
        // $id = 3;
        if (empty($id)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }
        // dd($id);
        // Fetch the details of Mitra Binaan along with its associated details
        // $details = MitraBinaanModels::with([
        //     'mitraBinaanDetails.sektorPenyaluran' // Eager load sektor penyaluran
        // ])
        //     ->where('id_mitra_binaan', $id) // Filter by the provided ID
        //     ->first();

        $detail = MitraBinaanModels::where('id_lembaga_penyalur_details', $id)->pluck('id_mitra_binaan_details')->toArray();
        $details = MitraBinaanDetailModels::whereIn('id_mitra_binaan_details', $detail)->get();
        
        // Check if the record exists
        if (empty($details)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }
        // dd($details);
        // Collect the `id_sektor_penyaluran` from the details
        $idSektorPenyaluran = $details->pluck('id_sektor_penyaluran')->toArray();

        // Fetch the sector names
        $sektorPenyalur = SektorPenyalurModels::whereIn('id', $idSektorPenyaluran)
            ->pluck('nama_sektor_penyaluran', 'id');
            // ->toArray();
        // dd($sektorPenyalur);
        // Format the data to include only the required fields
        $formattedDetails = $details->map(function ($detail) use ($sektorPenyalur) {
            return [
                'id' => $detail->id_mitra_binaan_details,
                'nama_mitra_binaan' => $detail->nama_mitra_binaan,
                'nik' => $detail->nik,
                'alamat_mitra_binaan' => $detail->alamat_mitra_binaan,
                'nomor_telepon' => $detail->nomor_telepon,
                'jenis_usaha' => $detail->jenis_usaha,
                'sektor_penyaluran' => $sektorPenyalur[$detail->id_sektor_penyaluran] ?? '',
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
    // public function list_mitra($id)
    // {
    //     if (empty($id)) {
    //     return redirect()->route("pumk.mitra-binaan.index");
    //     }
    //     // dd("list : ",$id);
    //     // Fetch the details from mitra_binaan_pumk and join mitra_binaan_details_pumk
    //        // Fetch the details using the provided lembaga_penyalur_id
    //         $details = DB::table('mitra_binaan_pumk')
    //         ->join('mitra_binaan_details_pumk', 'mitra_binaan_pumk.id_mitra_binaan_details', '=', 'mitra_binaan_details_pumk.id_mitra_binaan_details')
    //         ->join('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
    //         ->join('lembaga_penyaluran_pumk', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id', '=', 'lembaga_penyaluran_pumk.id')
    //         ->select(
    //             'mitra_binaan_details_pumk.nama_mitra_binaan',
    //             'mitra_binaan_details_pumk.nik',
    //             'mitra_binaan_details_pumk.alamat_mitra_binaan',
    //             'mitra_binaan_details_pumk.nomor_telepon',
    //             'mitra_binaan_details_pumk.jenis_usaha',
    //             'mitra_binaan_details_pumk.id_sektor_penyaluran',
    //             'mitra_binaan_details_pumk.jumlah_pembiayaan',
    //             'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
    //             'lembaga_penyaluran_details_pumk.tahun_penyaluran',
    //             'lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk'
    //         )
    //         ->where('lembaga_penyaluran_pumk.id', $id) // Filter by lembaga_penyalur_id
    //         ->whereNull('mitra_binaan_details_pumk.deleted_at') // Exclude soft-deleted records
    //         ->whereNull('mitra_binaan_pumk.deleted_at')->paginate(100000);
    //         // ->get();
    //     // $details = DB::table('mitra_binaan_pumk')
    //     //     ->join('mitra_binaan_details_pumk', 'mitra_binaan_pumk.id_mitra_binaan_details', '=', 'mitra_binaan_details_pumk.id_mitra_binaan_details')
    //     //     ->where('mitra_binaan_pumk.id_lembaga_penyalur_details', $id)
    //     //     // ->where('mitra_binaan_pumk.id_mitra_binaan', $id)
    //     //     ->select(
    //     //         'mitra_binaan_details_pumk.nama_mitra_binaan',
    //     //         'mitra_binaan_details_pumk.nik',
    //     //         'mitra_binaan_details_pumk.alamat_mitra_binaan',
    //     //         'mitra_binaan_details_pumk.nomor_telepon',
    //     //         'mitra_binaan_details_pumk.jenis_usaha',
    //     //         'mitra_binaan_details_pumk.id_sektor_penyaluran',
    //     //         'mitra_binaan_details_pumk.jumlah_pembiayaan',
    //     //     )
    //     //     ->paginate(1000); // Limit to 10 items per page

    //     // Check if the record exists
    //     if ($details->isEmpty()) {
    //         return redirect()->route("pumk.mitra-binaan.index");
    //     }

    //     // Return the data in a JSON response
    //     return response()->json($details, 200);
    // }

    public function list_mitra($id)
{
    if (empty($id)) {
        return redirect()->route("pumk.mitra-binaan.index");
    }

    // Fetch the details from mitra_binaan_pumk and join mitra_binaan_details_pumk
    // Fetch the details using the provided lembaga_penyalur_details_id
    $details = DB::table('mitra_binaan_pumk')
        ->join('mitra_binaan_details_pumk', 'mitra_binaan_pumk.id_mitra_binaan_details', '=', 'mitra_binaan_details_pumk.id_mitra_binaan_details')
        ->join('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
        ->join('lembaga_penyaluran_pumk', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id', '=', 'lembaga_penyaluran_pumk.id')
        ->select(
            'mitra_binaan_details_pumk.nama_mitra_binaan',
            'mitra_binaan_details_pumk.nik',
            'mitra_binaan_details_pumk.alamat_mitra_binaan',
            'mitra_binaan_details_pumk.nomor_telepon',
            'mitra_binaan_details_pumk.jenis_usaha',
            'mitra_binaan_details_pumk.id_sektor_penyaluran',
            'mitra_binaan_details_pumk.jumlah_pembiayaan',
            'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
            'lembaga_penyaluran_details_pumk.tahun_penyaluran',
            'lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk'
        )
        ->where('mitra_binaan_pumk.id_lembaga_penyalur_details', $id) // Filter by lembaga_penyalur_details_id
        ->whereNull('mitra_binaan_details_pumk.deleted_at') // Exclude soft-deleted records
        ->whereNull('mitra_binaan_pumk.deleted_at')
        ->paginate(100000); // Adjust the pagination limit as needed

    // Check if the record exists
    if ($details->isEmpty()) {
        return redirect()->route("pumk.mitra-binaan.index");
    }

    // Return the data in a JSON response
    return response()->json($details, 200);
}

    public function edit($id)
    {
        // dd($id);
        // get Details data
        $lembagaPenyaluranDetails = DB::table('lembaga_penyaluran_details_pumk')
        ->where('id', $id) // Use the given $id to filter the record
        ->first();
        $parentsData = LembagaPenyalurModels::where('id', $lembagaPenyaluranDetails->lembaga_penyaluran_pumk_id)->first();
        $tables = [];

        if (empty($parentsData)) return redirect()->route("pumk.mitra-binaaan.index");

        // Initialize arrays for new fields
        $parentsData->provinsi_penyaluran = '';
        $parentsData->wilayah_penyaluran = '';
        $parentsData->jumlah_anggaran_pumk = 0;
        $parentsData->tahun_penyaluran = '';
        $parentsData->nama_lembaga_penyalur;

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
                if ($locationDetails) {
                    // Collect province and city into arrays
                    $provinsiList[] = $locationDetails->province;
                    $wilayahList[] = $locationDetails->city;
                }
                // 
                // // Ensure the province is not added more than once
                // // if (!in_array($locationDetails->province, array_column($parentsData->provinsi_penyaluran, 'province'))) {
                // // $parentsData->provinsi_penyaluran= ['province' => $locationDetails->province];
                // $parentsData->provinsi_penyaluran = $locationDetails->province;
                // // }

                // // Ensure the city is not added more than once
                // // if (!in_array($locationDetails->city, array_column($parentsData->wilayah_penyaluran, 'city'))) {
                // // $parentsData->wilayah_penyaluran= ['city' => $locationDetails->city];
                // $parentsData->wilayah_penyaluran =  $locationDetails->city;
                // }
            }
        }

        $parentsData->provinsi_penyaluran = implode(', ', array_unique($provinsiList));
        $parentsData->wilayah_penyaluran = implode(', ', array_unique($wilayahList));
        // Format jumlahAnggaran
        $parentsData->jumlah_anggaran_pumk = $this->formatThousand($parentsData->jumlah_anggaran_pumk);

        // dd($parentsData);
        // Fetch additional details using list_detail logic
        // $listDetails = MitraBinaanModels::with(['mitraBinaanDetails.sektorPenyaluran'])
        //     ->where('id_mitra_binaan', $id) // Adjust ID as needed
        //     ->first();
        
        // $detail = MitraBinaanModels::where('id_lembaga_penyalur_details', $id)->pluck('id_mitra_binaan_details')->toArray();;
        // $details = MitraBinaanDetailModels::whereIn('id_mitra_binaan_details', $detail)->get();

        $details = DB::table('mitra_binaan_pumk')
        ->join('mitra_binaan_details_pumk', 'mitra_binaan_pumk.id_mitra_binaan_details', '=', 'mitra_binaan_details_pumk.id_mitra_binaan_details')
        ->join('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
        ->join('lembaga_penyaluran_pumk', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id', '=', 'lembaga_penyaluran_pumk.id')
        ->select(
            'mitra_binaan_details_pumk.id_mitra_binaan_details',
            'mitra_binaan_details_pumk.nama_mitra_binaan',
            'mitra_binaan_details_pumk.nik',
            'mitra_binaan_details_pumk.alamat_mitra_binaan',
            'mitra_binaan_details_pumk.nomor_telepon',
            'mitra_binaan_details_pumk.jenis_usaha',
            'mitra_binaan_details_pumk.id_sektor_penyaluran',
            'mitra_binaan_details_pumk.jumlah_pembiayaan',
            'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
            'lembaga_penyaluran_details_pumk.tahun_penyaluran',
            'lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk'
        )
        ->where('lembaga_penyaluran_details_pumk.id', $id) // Filter by lembaga_penyalur_id
        ->whereNull('mitra_binaan_details_pumk.deleted_at') // Exclude soft-deleted records
        ->whereNull('mitra_binaan_pumk.deleted_at')->get();

        // dd($details);
        $formattedDetails = $details->map(function ($detail) {
            return [
                'id' => $detail->id_mitra_binaan_details,
                'nama_mitra_binaan' => $detail->nama_mitra_binaan,
                'nik' => $detail->nik,
                'alamat' => $detail->alamat_mitra_binaan,
                'nomor_telepon' => $detail->nomor_telepon,
                'jenis_usaha' => $detail->jenis_usaha,
                'sektor_penyaluran_id' => $detail->id_sektor_penyaluran ?? 'N/A', // Make sure to handle missing values
                'sektor_penyaluran' => $detail->id_sektor_penyaluran, // Assuming this column holds sector information
                'jumlah_pembiayaan' => $detail->jumlah_pembiayaan,
                'nama_lembaga_penyalur' => $detail->nama_lembaga_penyalur,
                'tahun_penyaluran' => $detail->tahun_penyaluran,
                'jumlah_anggaran_pumk' => $detail->jumlah_anggaran_pumk,
            ];
        });
        // if (!empty($listDetails)) {
            // $formattedDetails = $listDetails->mitraBinaanDetails->map(function ($detail) {
            // $formattedDetails = $details->map(function ($detail) {
            //     return [
            //         'id' => $detail->id_mitra_binaan_details,
            //         'nama_mitra_binaan' => $detail->nama_mitra_binaan,
            //         'nik' => $detail->nik,
            //         'alamat' => $detail->alamat_mitra_binaan,
            //         'nomor_telepon' => $detail->nomor_telepon,
            //         'jenis_usaha' => $detail->jenis_usaha,
            //         'sektor_penyaluran_id' => $detail->sektorPenyaluran->id ?? 'N/A',
            //         'sektor_penyaluran' => $detail->sektorPenyaluran->nama_sektor_penyaluran ?? 'N/A',
            //         'jumlah_pembiayaan' => $detail->jumlah_pembiayaan,
            //     ];
            // });
        // dd( $formattedDetails);
            // Insert into tables
            $tables = $formattedDetails;
        // }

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
        $id_lembaga_penyalur_details = $formsData['lembaga_penyaluran_details_id'];
        // $idParents = $request->input("id");
        $status = $request->input("status");
        $curUser = Auth::user();
// dd($formsData);
        $saveData = [];
        $saveDetails = [];
        $activeData = [];
        $updateAssessment = [];
        // dd($request);
        // Save main form data
        $saveData = [
            "id_mitra_binaan" => $formsData['id'],
            "id_lembaga_penyalur_details" => $formsData["lembaga_penyaluran_details_id"],
            // "id_lembaga_penyalur_details" => isset($formsData["nama_lembaga"]["0"]["value"])
            //     ? $formsData["nama_lembaga"]["0"]["value"]
            //     : null, // Default to null if not found
            // "alamat_lembaga_penyalur" => $formsData["alamat_lembaga_penyalur"],
            "status" => $status,
            "updated_by" => $curUser->id,
            "updated_at" => now(),
        ];

        // dd($details);
        // $id = null;
        foreach ($details as $keyDetails => $valueDetails) {
            // Check required fields
            // dd($valueDetails);
            if (empty($valueDetails["nama_mitra_binaan"])) {
                return redirect()->back()->with('error', 'Required fields are missing!');
            }
            $ids[] = $valueDetails["id"]; 
            $saveDetails[$keyDetails] = [
                // $id => $valueDetails["id"],
                // "lembaga_penyaluran_pumk_id" => $idParents,
                "nama_mitra_binaan" => $valueDetails["nama_mitra_binaan"],
                "nik" => $valueDetails["nik"],
                "alamat_mitra_binaan" => $valueDetails["alamat"],
                "nomor_telepon" => $valueDetails["nomor_telepon"],
                "jenis_usaha" => $valueDetails["jenis_usaha"],
                "id_sektor_penyaluran" => $valueDetails["sektor_penyaluran"],
                "jumlah_pembiayaan" => $this->parseToDecimal($valueDetails["jumlah_pembiayaan"]),
                // "created_by" => $curUser->id,
                // "updated_by" => $curUser->id,
                "created_at" => now(),
                "updated_at" => now(),
            ];

            if ($valueDetails["id"] != 0) $activeData[] = $valueDetails["id"];
        }

        // dd($details);
        DB::beginTransaction();
        try {
            // Update or create the record for mitra_binaan_pumk
            // dd($idParents);
            $parentRecord = MitraBinaanModels::find($id_lembaga_penyalur_details);
            if ($parentRecord) {
                // Update the existing record if it exists
                $parentRecord->update($saveData);
            } else {
                // Create a new record if it doesn't exist
                $parentRecord = MitraBinaanModels::create($saveData);
            }
            // dd($parentRecord);
            // Process the details for mitra_binaan_details_pumk
            foreach ($saveDetails as $key => $detail) {
                // dd($detail);
                if ($ids) {
                    // Update the existing details if the ID exists
                    $x = 
                    MitraBinaanDetailModels::where("id_mitra_binaan_details", $ids)
                        ->update($detail);
                    // dd($x);  // Debugging, remove this in production
                } else {
                    // Create a new record for mitra_binaan_details_pumk if ID is 0
                    $detail["id_mitra_binaan"] = $parentRecord->id; // Associate with the parent record
                    // $detail["id_mitra_binaan"] = $parentRecord->id; // Associate with the parent record
                    MitraBinaanDetailModels::create($detail);
                }
            }
    
            // Handle deleting inactive details
            // Fetch all IDs of details associated with the given parent ID
            $existingIds = DB::table('mitra_binaan_details_pumk')
            ->join('mitra_binaan_pumk', 'mitra_binaan_details_pumk.id_mitra_binaan_details', '=', 'mitra_binaan_pumk.id_mitra_binaan_details')
            ->where('mitra_binaan_pumk.id_mitra_binaan', $parentRecord->id)
            ->pluck('mitra_binaan_details_pumk.id_mitra_binaan_details')
            ->toArray();

            // dd(['Existing IDs' => $existingIds]); // Debugging: Check fetched IDs

            // Ensure $activeData matches the correct format
            $activeData = array_map('intval', $activeData);
            // dd(['Active Data' => $activeData]); // Debugging: Check active IDs

            // Determine which IDs are inactive
            $inactiveIds = array_diff($existingIds, $activeData);
            // dd(['Inactive IDs' => $inactiveIds]);
            // Delete inactive details
            MitraBinaanDetailModels::whereIn('id_mitra_binaan_details', $inactiveIds)->delete();

            // Check if all associated details are deleted
            $remainingDetailsCount = DB::table('mitra_binaan_details_pumk')
            ->join('mitra_binaan_pumk', 'mitra_binaan_pumk.id_mitra_binaan_details', '=', 'mitra_binaan_details_pumk.id_mitra_binaan_details')
            ->where('mitra_binaan_pumk.id_mitra_binaan', $parentRecord->id)
            ->count();

            if ($remainingDetailsCount === 0) {
            $parentRecord->delete(); // Delete the parent record if no details exist
            }

            // dd($saveData);
            // die;
             // Save Log
             $saveLog = $this->saveLog('mitra_binaan_pumk', $formsData['id'], "create new record status : " . $status, 1);

            DB::commit();
            return redirect()->route('pumk.mitra-binaan.index')->with('success', 'Data updated successfully!');
        }    
        // try {
        //     // Update main record
        //     dd($details);
        //     $parentRecord = LembagaPenyalurModels::findOrFail($idParents);
        //     // dd($parentRecord);
        //     $parentRecord->update($saveData);
        //     // dd($saveData);
        //     // Delete unused child records
        //     $existingIds = $parentRecord->lembaga_penyaluran_details()->pluck('id')->toArray();
        //     $inactiveIds = array_diff($existingIds, $activeData);

        //     LembagaPenyalurDetailsModels::whereIn('id', $inactiveIds)->delete();

        //     // Update or create new details
        //     foreach ($saveDetails as $detail) {
        //         if ($detail["id"] > 0) {
        //             LembagaPenyalurDetailsModels::where("id", $detail["id"])->update($detail);
        //         } else {
        //             LembagaPenyalurDetailsModels::create($detail);
        //         }
        //     }

        //     DB::commit();
        //     return redirect()->route('pumk.mitar-binaan.index')->with('success', 'Data updated successfully!');
        // } 
        catch (\Throwable $e) {
            dd($e);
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
            MitraBinaanModels::whereIn('id_mitra_binaan', $mitraBinaanIds)->delete();

            DB::commit();

            return true;
        } catch (\Throwable $th) {
            // Rollback the transaction in case of an error
            DB::rollBack();
            return false;
        }
    }
}
