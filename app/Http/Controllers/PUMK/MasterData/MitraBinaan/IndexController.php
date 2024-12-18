<?php

namespace App\Http\Controllers\PUMK\MasterData\MitraBinaan;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanDetailModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\SektorPenyalurModels;
use App\Http\Controllers\Controller;
use App\MitraBinaanPumk;
use Database\Seeders\MitraBinaan;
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
                DB::raw("STRING_AGG(locations.city, ', ') as wilayah")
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
                'mitra_binaan_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
                'lembaga_penyaluran_details_pumk.tahun_penyaluran',
                'lembaga_penyaluran_details_pumk.id as id_lembaga_penyalur_details',
                'lembaga_penyaluran_details_pumk.updated_at', // Include updated_at
                'lembaga_penyaluran_details_pumk.created_at',
                DB::raw('COALESCE(location_agg.wilayah, \'\') as wilayah'), // Concatenate villages
                DB::raw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) as jumlah_penyaluran_pumk'),
                DB::raw('COUNT(DISTINCT mitra_binaan_pumk.id) as jumlah_mitra_binaan'),
                DB::raw('MAX(mitra_binaan_pumk.status) as status'),
            )
            ->groupBy(
                'mitra_binaan_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
                'lembaga_penyaluran_details_pumk.tahun_penyaluran',
                'lembaga_penyaluran_details_pumk.id',
                'lembaga_penyaluran_details_pumk.updated_at', // Group by updated_at
                'lembaga_penyaluran_details_pumk.created_at',
                'location_agg.wilayah'
            )
            ->having(DB::raw('COUNT(DISTINCT mitra_binaan_pumk.id)'), '>', 0);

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
                            ->whereColumn('mitra_binaan_details_pumk.id', 'mitra_binaan_pumk.id')
                            ->where(function ($query) use ($searchTerm) {
                                $query->where('mitra_binaan_details_pumk.nama_mitra_binaan', 'like', '%' . $searchTerm . '%')
                                    ->orWhere('mitra_binaan_details_pumk.nik', 'like', '%' . $searchTerm . '%')
                                    ->orWhere('mitra_binaan_details_pumk.alamat_mitra_binaan', 'like', '%' . $searchTerm . '%')
                                    ->orWhere('mitra_binaan_details_pumk.jenis_usaha', 'like', '%' . $searchTerm . '%');
                            });
                    });
            });
        }

        // Filter by year
        if ($request->filled('year')) {
            $tahun = $request->input('year');
            $subQuery->where('lembaga_penyaluran_details_pumk.tahun_penyaluran', $tahun);
        }

        // Filter by status
        if ($request->filled('status')) {
            $status = $request->input('status');
            $subQuery->where('mitra_binaan_pumk.status', $status);
        }

        // Wrap the subquery for pagination
        $query = DB::table(DB::raw("({$subQuery->toSql()}) as sub"))
            ->mergeBindings($subQuery) // Ensure bindings are applied correctly
            ->select('*')
            ->orderByRaw('COALESCE(updated_at, created_at) DESC');

        // Apply pagination
        $data = $query->paginate($request->get('per_page', 10));

        // Reinitialize
        foreach ($data as $key => $value) :
            // Rearrange
            $wilayah = implode(", ", array_unique(explode(",", str_replace(", ", ",", $value->wilayah))));

            $value->wilayah = $wilayah;
        endforeach;

        // Return response
        return [
            'data' => $data
        ];
    }

    public function create()
    {
        return Inertia::render("PUMK/MasterData/MitraBinaan/Create");
    }

    public function store(Request $request)
    {
        $formData = $request->input("form");
        $details = $request->input("detail");
        $status = $request->input("status");
        $curUser = Auth::user();

        // Prepare data Parents
        $saveData = [
            "id_lembaga_penyalur_details"   => $formData["lembaga_penyaluran_details_id"],
            "status"                        => $status,
            "created_by"                    => $curUser->id,
            "updated_by"                    => $curUser->id,
            "created_at"                    => date("Y-m-d H:i:s"),
            "updated_at"                    => date("Y-m-d H:i:s")
        ];

        // Prepare data details
        foreach ($details as $key => $value) :

            $saveDetails[] = [
                "id_mitra_binaan"       => 0,
                "id_sektor_penyaluran"  => (empty($value["sektor_penyaluran"])) ? 0 : $value["sektor_penyaluran"],
                "nama_mitra_binaan"     => $value["nama_mitra_binaan"],
                "nik"                   => $value["nik"],
                "alamat_mitra_binaan"   => $value["alamat"],
                "nomor_telepon"         => $value["nomor_telepon"],
                "jenis_usaha"           => $value["jenis_usaha"],
                "jumlah_pembiayaan"     => (empty($value["jumlah_pembiayaan"])) ? 0 : $this->parseToDecimal($value["jumlah_pembiayaan"]),
                "created_by"            => $curUser->id,
                "updated_by"            => $curUser->id,
                "created_at"            => date("Y-m-d H:i:s"),
                "updated_at"            => date("Y-m-d H:i:s"),
            ];

        endforeach;

        DB::beginTransaction();

        try {

            // Create parents
            $create = MitraBinaanModels::create($saveData);

            // save details
            if (!empty($saveDetails)) :
                foreach ($saveDetails as &$details) {
                    $details["id_mitra_binaan"] = $create->id;
                }
                $detailsSave = MitraBinaanDetailModels::insert($saveDetails);
            endif;

            // Save Log
            $saveLog = $this->saveLog('mitra_binaan_pumk', $create->id, "create new record status : " . $status, $curUser->id);

            // Commit Transaction
            DB::commit();

            return redirect()->route("pumk.mitra-binaan.index")->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {

            // Rollback Transaction
            DB::rollback();
            Log::error('Error saving Mitra Binaan: ' . $th->getMessage());
            return redirect()->route('pumk.mitra-binaan.index')->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {
        // Get Details
        $detailsMitra = MitraBinaanModels::find($id);

        // Create logs
        $this->auditCustomLog(MitraBinaanModels::class, "Open Detail Tab", $id);

        // return formatedDetails
        $formattedDetails = [
            "id"                => $id,
            "tahun_penyaluran" => $detailsMitra->lembagaPenyalurDetails->tahun_penyaluran,
            "nama_lembaga_penyalur" => $detailsMitra->lembagaPenyalurDetails->lembaga_penyaluran->nama_lembaga_penyalur,
            "jumlah_anggaran_pumk" => $detailsMitra->lembagaPenyalurDetails->jumlah_anggaran_pumk,
            "id_lembaga_penyaluran_details" => $detailsMitra->id_lembaga_penyalur_details,
            "wilayahSlot" => [],
            "status"      => $detailsMitra->status,
            "wilayah_penyaluran" => ""
        ];

        // Get Wilayah
        foreach ($detailsMitra->lembagaPenyalurDetails->lembaga_penyaluran_details_location as $key => $value) :
            $formattedDetails["wilayahSlot"][] = $value->locations->city;
        endforeach;

        // Serialize
        $formattedDetails["wilayah_penyaluran"] = implode(", ", $formattedDetails["wilayahSlot"]);

        return Inertia::render("PUMK/MasterData/MitraBinaan/Detail", [
            "details" => $formattedDetails,
        ]);
    }

    public function list_detail($id)
    {
        if (empty($id)) {
            return redirect()->route("pumk.mitra-binaan.index");
        }

        $details = MitraBinaanDetailModels::where('id_mitra_binaan', $id)->leftJoin("sektor_penyaluran_pumk", "sektor_penyaluran_pumk.id", "=", "mitra_binaan_details_pumk.id_sektor_penyaluran")
            ->select(["mitra_binaan_details_pumk.*", "sektor_penyaluran_pumk.nama_sektor_penyaluran as sektor_penyaluran"]);

        // Check if the record exists
        if (empty($details)) return [];

        // Render the Inertia view with the fetched data
        return [
            'data' => $details->paginate(10)
        ];
    }

    public function list_mitra($id)
    {
        if (empty($id)) return;

        // Fetch the details from mitra_binaan_pumk and join mitra_binaan_details_pumk
        // Fetch the details using the provided lembaga_penyalur_details_id

        $details = MitraBinaanDetailModels::where('id_mitra_binaan', $id)->join("sektor_penyaluran_pumk", "sektor_penyaluran_pumk.id", "=", "mitra_binaan_details_pumk.id_sektor_penyaluran")
            ->select(["mitra_binaan_details_pumk.*", "sektor_penyaluran_pumk.nama_sektor_penyaluran as sektor_penyaluran"])->get();

        // Return the data in a JSON response
        return $details;
    }

    public function edit($id)
    {
        $parentsData = MitraBinaanModels::find($id);
        $tables = [];
        $locations = [];

        // Add additional datas
        $parentsData->tahun_penyaluran = $parentsData->lembagaPenyalurDetails->tahun_penyaluran;
        $parentsData->nama_lembaga = $parentsData->lembagaPenyalurDetails->lembaga_penyaluran->nama_lembaga_penyalur;
        $parentsData->jumlah_anggaran_pumk = $this->formatThousand($parentsData->lembagaPenyalurDetails->jumlah_anggaran_pumk);

        // Get Wilayah Details
        foreach ($parentsData->lembagaPenyalurDetails->lembaga_penyaluran_details_location as $key => $value) :
            $locations[] = $value->locations->city;
        endforeach;

        $parentsData->wilayah_penyaluran = implode(", ", $locations);

        // Make Tables data
        foreach ($parentsData->mitraBinaanDetails as $key => $value) :
            $tables[] = [
                "id"                => $value->id,
                "active"            => true,
                "nama_mitra_binaan" => $value->nama_mitra_binaan,
                "nik"               => $value->nik,
                "alamat"            => $value->alamat_mitra_binaan,
                "nomor_telepon"     => $value->nomor_telepon,
                "jenis_usaha"       => $value->jenis_usaha,
                "sektor_penyaluran" => $value->id_sektor_penyaluran,
                "jumlah_pembiayaan" => $this->formatThousand($value->jumlah_pembiayaan),
            ];
        endforeach;

        // Create logs
        $this->auditCustomLog(MitraBinaanModels::class, "Open Edit Tab", $id);

        return Inertia::render('PUMK/MasterData/MitraBinaan/Edit', [
            "forms" => $parentsData,
            "table" => $tables
        ]);
    }

    public function update(Request $request)
    {
        $formsData = $request->input("form");
        $details = $request->input("detail");
        $idParents = $request->input("id");
        $status = $request->input("status");
        $curUser = Auth::user();
        $saveData = [];
        $newDetails = [];
        $updateDetails = [];
        $activeData = [];

        // Make the parent data to update
        $saveData = [
            "id_lembaga_penyalur_details"   => $formsData["lembaga_penyaluran_details_id"],
            "status"                        => $status,
            "updated_by"                    => $curUser->id,
            "updated_at"                    => date("Y-m-d H:i:s")
        ];

        // Make data details
        foreach ($details as $key => $value) :

            if (!empty($value["id"])):
                $activeData[] = $value["id"];
                $updateDetails[] = [
                    "id"                    => $value["id"],
                    "id_mitra_binaan"       => $idParents,
                    "id_sektor_penyaluran"  => $value["sektor_penyaluran"],
                    "nama_mitra_binaan"     => $value["nama_mitra_binaan"],
                    "nik"                   => $value["nik"],
                    "alamat_mitra_binaan"   => $value["alamat"],
                    "nomor_telepon"         => $value["nomor_telepon"],
                    "jenis_usaha"           => $value["jenis_usaha"],
                    "jumlah_pembiayaan"     => (empty($value["jumlah_pembiayaan"])) ? 0 : $this->parseToDecimal($value["jumlah_pembiayaan"]),
                    "updated_by"            => $curUser->id,
                    "updated_at"            => date("Y-m-d H:i:s"),
                ];
            else :
                $newDetails[] = [
                    "id_mitra_binaan"       => $idParents,
                    "id_sektor_penyaluran"  => $value["sektor_penyaluran"],
                    "nama_mitra_binaan"     => $value["nama_mitra_binaan"],
                    "nik"                   => $value["nik"],
                    "alamat_mitra_binaan"   => $value["alamat"],
                    "nomor_telepon"         => $value["nomor_telepon"],
                    "jenis_usaha"           => $value["jenis_usaha"],
                    "jumlah_pembiayaan"     => (empty($value["jumlah_pembiayaan"])) ? 0 : $this->parseToDecimal($value["jumlah_pembiayaan"]),
                    "created_by"            => $curUser->id,
                    "updated_by"            => $curUser->id,
                    "created_at"            => date("Y-m-d H:i:s"),
                    "updated_at"            => date("Y-m-d H:i:s"),
                ];

            endif;

        endforeach;

        DB::beginTransaction();

        try {

            // Update Parents data
            $updateParents = MitraBinaanModels::where("id", $idParents)->update($saveData);

            // Delete unactive details
            $deleteDetails = MitraBinaanDetailModels::whereNotIn("id", $activeData)->where("id_mitra_binaan", $idParents)->delete();

            // Update details data if exist
            if(!empty($updateDetails)):
                foreach ($updateDetails as &$updateData) :
                    $update = MitraBinaanDetailModels::where("id", $updateData)->update(array_diff_key($updateData, array_flip(['id'])));
                endforeach;
            endif;

            // Create New Details if exist
            if(!empty($newDetails)) :
                $create = MitraBinaanDetailModels::insert($newDetails);
            endif;

            // Save Log
            $saveLog = $this->saveLog('mitra_binaan_pumk', $idParents, "update record status : " . $status, $curUser->id);

            // Commit Transaction
            DB::commit();

            return redirect()->route("pumk.mitra-binaan.index")->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            // Rollback the transaction in case of an error
            DB::rollback();
            Log::error('Error saving Mitra Binaan: ' . $th->getMessage());
            return redirect()->route('pumk.mitra-binaan.index')->with('error', 'Something went wrong!');
        }
    }

    public function delete($id)
    {
        $delete = MitraBinaanModels::find($id);

        DB::beginTransaction();

        try {

            $delete->delete();
            $this->deleteLog("mitra_binaan_pumk", $id);

            DB::commit();

            return true;
        } catch (\Throwable $th) {
            // Rollback the transaction in case of an error
            DB::rollBack();
            return false;
        }
    }

    public function getHistoryLogs($id)
    {
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "mitra_binaan_pumk")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }
}
