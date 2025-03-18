<?php

namespace App\Http\Controllers\PUMK\MasterData\MitraBinaan;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanDetailModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\SektorPenyalurModels;
use App\Exports\MitraBinaanTemplateExport;
use App\Http\Controllers\Controller;
use App\Imports\MitraBinaanImport;
use App\MitraBinaanPumk;
use Database\Seeders\MitraBinaan;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Maatwebsite\Excel\Facades\Excel;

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
        $query = MitraBinaanModels::query()
            ->select([
                "mitra_binaan_pumk.id",
                DB::raw("COUNT(DISTINCT CASE WHEN mitra_binaan_details_pumk.deleted_at IS NULL THEN mitra_binaan_details_pumk.id END) as jumlah_mitra_binaan"), // Only count non-deleted records
                DB::raw('STRING_AGG(locations.city, \',\') as wilayah'),
                "mitra_binaan_pumk.updated_at",
                "lembaga_penyaluran_pumk.nama_lembaga_penyalur",
                "mitra_binaan_pumk.status",
                "lembaga_penyaluran_details_pumk.tahun_penyaluran",
            ])
            ->leftJoin("mitra_binaan_details_pumk", "mitra_binaan_pumk.id", "=", "mitra_binaan_details_pumk.id_mitra_binaan")
            ->leftJoin("lembaga_penyaluran_details_pumk", "mitra_binaan_pumk.id_lembaga_penyalur_details", "=", "lembaga_penyaluran_details_pumk.id")
            ->leftJoin("lembaga_penyaluran_pumk", "lembaga_penyaluran_pumk.id", "=", "lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id")
            ->leftJoin("lembaga_penyaluran_details_pumk_locations", "lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id", "=", "lembaga_penyaluran_details_pumk.id")
            ->leftJoin("locations", 'lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')
            ->groupBy([
                "mitra_binaan_pumk.id",
                "mitra_binaan_pumk.updated_at",
                "lembaga_penyaluran_details_pumk.tahun_penyaluran",
                "lembaga_penyaluran_pumk.nama_lembaga_penyalur",
                "mitra_binaan_pumk.status",
            ]);

        // Filter by year
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('year'));
        }

        // Filter by year
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('mitra_binaan_pumk.status', $request->input('status'));
        }

        // Apply filtering in the subquery
        if ($request->has('search') && !empty($request->input('search'))) {
            $searchTerm = $request->input('search');
            $query->where(function ($q) use ($searchTerm) {
                $q->where('lembaga_penyaluran_pumk.nama_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orWhere('lembaga_penyaluran_pumk.nama_pic', 'like', '%' . $searchTerm . '%')
                    ->orWhere('lembaga_penyaluran_pumk.alamat_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orWhere('lembaga_penyaluran_details_pumk.tahun_penyaluran', 'like', '%' . $searchTerm . '%')
                    ->orWhere('locations.city', 'like', '%' . $searchTerm . '%')
                    ->orWhere('mitra_binaan_details_pumk.nama_mitra_binaan', 'like',  '%' . $searchTerm . '%')
                    ->orWhere('mitra_binaan_details_pumk.nomor_telepon', 'like',  '%' . $searchTerm . '%')
                    ->orWhere('mitra_binaan_details_pumk.nik', 'like',  '%' . $searchTerm . '%');
            });
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :

            if (in_array($request->input('sortColumn'), ['status'])) :
                $query->orderBy("mitra_binaan_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));

            elseif (in_array($request->input('sortColumn'), ['nama_lembaga_penyalur'])) :
                $query->orderBy("lembaga_penyaluran_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));

            elseif (in_array($request->input('sortColumn'), ['tahun_penyaluran'])) :
                $query->orderBy("lembaga_penyaluran_details_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));

            else :
                $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
            endif;

        else :
            $query->orderBy('mitra_binaan_pumk.updated_at', "DESC");
        endif;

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

    public function list_mitra($id, Request $request)
    {
        if (empty($id)) return;

        $details = MitraBinaanDetailModels::where('id_mitra_binaan', $id)
            ->leftJoin("sektor_penyaluran_pumk", "sektor_penyaluran_pumk.id", "=", "mitra_binaan_details_pumk.id_sektor_penyaluran")
            ->leftJoin('mitra_binaan_pumk', 'mitra_binaan_pumk.id', '=', 'mitra_binaan_details_pumk.id_mitra_binaan')
            ->leftJoin('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
            ->select(["mitra_binaan_details_pumk.*", "sektor_penyaluran_pumk.nama_sektor_penyaluran as sektor_penyaluran"]);

        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :

            if (in_array($request->input('sortColumn'), ['status'])) :
                $details->orderBy("mitra_binaan_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));

            elseif (in_array($request->input('sortColumn'), ['nama_lembaga_penyalur'])) :
                $details->orderBy("lembaga_penyaluran_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));

            elseif (in_array($request->input('sortColumn'), ['tahun_penyaluran'])) :
                $details->orderBy("lembaga_penyaluran_details_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));

            else :
                $details->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
            endif;

        else :
            $details->orderBy('mitra_binaan_details_pumk.updated_at', "DESC");
        endif;

        // Return the data in a JSON response
        return [
            "data" => $details->paginate($request->get('per_page', 10))
        ];
    }

    public function list_detail_mitra(Request $request)
    {
        $details = MitraBinaanDetailModels::leftJoin("sektor_penyaluran_pumk", "sektor_penyaluran_pumk.id", "=", "mitra_binaan_details_pumk.id_sektor_penyaluran")
            ->leftJoin('mitra_binaan_pumk', 'mitra_binaan_pumk.id', '=', 'mitra_binaan_details_pumk.id_mitra_binaan')
            ->leftJoin('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
            ->select(["mitra_binaan_details_pumk.*", "sektor_penyaluran_pumk.nama_sektor_penyaluran as sektor_penyaluran"]);

        // Filter by start and end year if provided
        if ($request->has('end_year') && $request->has('start_year') && !empty($request->input('start_year')) && !empty($request->input('end_year'))) {
            // $query->whereBetween('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('end_year'));
            $details->whereRaw('CAST([tahun_penyaluran] AS INT) BETWEEN ? AND ?', [$request->input('start_year'), $request->input('end_year')]);
        }
        // Filter by start year if provided
        elseif ($request->has('start_year') && !empty($request->input('start_year'))) {
            $details->where('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('start_year'));
        }

        // Filter by end year if provided
        elseif ($request->has('end_year') && !empty($request->input('end_year'))) {
            $details->where('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('end_year'));
        }

        if ($request->has('institution') && !empty($request->input('institution'))) {
            $details->where('lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id', $request->input('institution'));
        }

        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :

            if (in_array($request->input('sortColumn'), ['status'])) :
                $details->orderBy("mitra_binaan_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));

            elseif (in_array($request->input('sortColumn'), ['nama_lembaga_penyalur'])) :
                $details->orderBy("lembaga_penyaluran_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));

            elseif (in_array($request->input('sortColumn'), ['tahun_penyaluran'])) :
                $details->orderBy("lembaga_penyaluran_details_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));

            else :
                $details->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
            endif;

        else :
            $details->orderBy('mitra_binaan_pumk.updated_at', "DESC");
        endif;

        // Check if the record exists
        if (empty($details)) return [];
        // dd($details->get());
        // Render the Inertia view with the fetched data
        return [
            'data' => $details->paginate($request->get('per_page', 10))
        ];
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
            if (!empty($updateDetails)):
                foreach ($updateDetails as &$updateData) :
                    $update = MitraBinaanDetailModels::where("id", $updateData)->update(array_diff_key($updateData, array_flip(['id'])));
                endforeach;
            endif;

            // Create New Details if exist
            if (!empty($newDetails)) :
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

    public function importMitraBinaanDetail(Request $request)
    {
        // dd($request);
        // $request->validate([
        //     'file' => 'required|mimes:xlsx,xls,csv',
        // ]);
        // dd($request->file('file'));

        $import = new MitraBinaanImport();
        Excel::import($import, $request->file('file'));

        $items = $import->collection(Excel::toCollection(new MitraBinaanImport(), $request->file('file'))->first());

        return response()->json([
            'message' => 'File imported successfully',
            'data' => $items->toArray(),
        ]);
    }

    public function exportMitraBinaanTemplate()
    {
        $export = new MitraBinaanTemplateExport();
        return Excel::download($export, 'mitra_binaan_template.xlsx');
    }
}
