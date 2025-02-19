<?php

namespace App\Http\Controllers\PUMK\Kalkulator;

use App\Domain\IAM\Models\User;
use App\Domain\PUMK\KalkulatorEkonomi\KalkulatorModel;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\KartuAngsuran;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Exports\KalkulatorSimulasiExport;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class IndexController extends Controller
{
    use LogHistoryTraits;

    public function Index()
    {
        return Inertia::render('PUMK/Kalkulator/Index');
    }

    public function create()
    {
        return Inertia::render("PUMK/Kalkulator/Create");
    }

    public function edit($id)
    {
        // Get details
        $details = KalkulatorModel::find($id);

        if (empty($details)):
            return redirect()->route("pumk.kalkulator.index")->with('error', "Cannot find kalkulator detail!");
        endif;

        // Create logs
        $this->auditCustomLog(KalkulatorModel::class, "Open Edit Tab", $id);

        return Inertia::render("PUMK/Kalkulator/Edit", [
            "details" => [
                "kalkulator"        => json_decode($details->kalkulator),
                "tanggal"           => Carbon::parse($details->kalkulator_date)->format("Y-m-d"),
                "nama_lembaga"      => ["value" => $details->lembaga_penyaluran->id, "label" => $details->lembaga_penyaluran->nama_lembaga_penyalur],
                "status"            => $details->status,
                "initial_lembaga"   =>  $details->lembaga_penyaluran->nama_lembaga_penyalur,
                "id"                => $id,
                "tahun_penyaluran"  => $details->tahun_penyaluran
            ]
        ]);
    }

    public function detail($id)
    {

        // Detail Kalkulator Ekonomi
        $details = KalkulatorModel::where("id", $id)->first();
        $kalkulator = [];
        $forms = [];

        if (empty($details)):
            return redirect()->route("pumk.kalkulator.index")->with('error', "Kalkulator Ekonomi Detail Not Exist!");
        endif;

        // Serialize data
        $forms = [
            "nama_lembaga_penyalur" => $details->lembaga_penyaluran->nama_lembaga_penyalur,
            "id_lembaga_penyalur"   => $details->lembaga_penyaluran_pumk_id,
            "tanggal"               => Carbon::parse($details->kalkulator_date)->format("d/m/Y"),
            "status"                => $details->status,
            "tahun_penyaluran"      => $details->tahun_penyaluran,
            "id"                    => $details->id
        ];

        $kalkulator = json_decode($details->kalkulator);

        // Create logs
        $this->auditCustomLog(KalkulatorModel::class, "Open Detail Tab", $id);

        return Inertia::render("PUMK/Kalkulator/Detail", [
            "forms"         => $forms,
            "kalkulator"    => $kalkulator
        ]);
    }

    public function list(Request $request)
    {
        $query = KalkulatorModel::query()
            ->select([
                "lembaga_penyaluran_pumk.nama_lembaga_penyalur",
                "kalkulator_ekonomi_pumk.roa",
                "kalkulator_ekonomi_pumk.roe",
                "kalkulator_ekonomi_pumk.id",
                "kalkulator_ekonomi_pumk.status",
                DB::raw("YEAR(kalkulator_ekonomi_pumk.kalkulator_date) as rasio_ekonomi"),
            ])
            ->join("lembaga_penyaluran_pumk", 'lembaga_penyaluran_pumk.id', '=', 'kalkulator_ekonomi_pumk.lembaga_penyaluran_pumk_id');

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where("nama_lembaga_penyalur", 'like', '%' . $search . '%')
                    ->orWhere("roe", 'like', '%' . $search . '%')
                    ->orWhere("roa", 'like', '%' . $search . '%')
                    ->orWhereYear("kalkulator_ekonomi_pumk.kalkulator_date", 'like', '%' . $search . '%')
                    ->orWhere("kalkulator_ekonomi_pumk.status", 'like', '%' . $search . '%');
            });
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('kalkulator_ekonomi_pumk.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :

            if (in_array($request->input('sortColumn'), ["nama_lembaga_penyalur"])):
                $query->orderBy("lembaga_penyaluran_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));
            else :
                $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
            endif;

        else :
            $query->orderBy('kalkulator_ekonomi_pumk.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function store(Request $request)
    {

        $status     = $request->input("status");
        $form       = $request->input("form");
        $year       = $request->input("year");
        $saveData   = [];
        $curUser    = Auth::user();

        // Check if record already exist or not!
        $checkRecord = KalkulatorModel::where("lembaga_penyaluran_pumk_id", $form["nama_lembaga"][0]["value"])->whereYear("kalkulator_date", $year)->first();

        if (!empty($checkRecord)):
            return redirect()->route("pumk.kalkulator.create")->with('error', "Kalkulator " . $form["nama_lembaga"][0]["label"] . " Year : " . $year . " is Already Exist!");
        endif;

        $saveData = [
            "lembaga_penyaluran_pumk_id"    => $form["nama_lembaga"][0]["value"],
            "kalkulator_date"               => Carbon::parse($form["tanggal"])->format("Y-m-d"),
            "kalkulator"                    => json_encode($form["kalkulator"]),
            "created_by"                    => $curUser->id,
            "updated_by"                    => $curUser->id,
            "created_at"                    => date("Y-m-d H:i:s"),
            "updated_at"                    => date("Y-m-d H:i:s"),
            "status"                        => $status,
            "tahun_penyaluran"              => $year
        ];

        // Check if roa & roe exist
        if (array_key_exists("roa", $form["kalkulator"])):
            $saveData["roa"] = round($form["kalkulator"]["roa"], 3);
        endif;

        if (array_key_exists("roe", $form["kalkulator"])):
            $saveData["roe"] = round($form["kalkulator"]["roe"], 3);
        endif;

        // Try to Save
        DB::beginTransaction();

        try {

            // Save data
            $create = KalkulatorModel::create($saveData);

            // Save Log
            $saveLog = $this->saveLog('kalkulator_ekonomi', $create->id, "create new record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("pumk.kalkulator.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            //throw $th;

            DB::rollBack();

            Log::error('Error create Kalkulator Ekonomi: ' . $th->getMessage());

            return redirect()->route("pumk.kalkulator.index")->with('error', 'Something went wrong!');
        };
    }

    public function update(Request $request)
    {

        $status     = $request->input("status");
        $form       = $request->input("form");
        $id         = $request->input("id");
        $saveData   = [];
        $curUser    = Auth::user();

        $saveData = [
            "kalkulator"                    => json_encode($form["kalkulator"]),
            "created_by"                    => $curUser->id,
            "updated_by"                    => $curUser->id,
            "created_at"                    => date("Y-m-d H:i:s"),
            "updated_at"                    => date("Y-m-d H:i:s"),
            "status"                        => $status,
            "tahun_penyaluran"              => $form["tahun_penyaluran"],
        ];

        if ($status == "draft"):
            $saveData = [
                "lembaga_penyaluran_pumk_id"    => $form["nama_lembaga"][0]["value"],
                "kalkulator_date"               => Carbon::parse($form["tanggal"])->format("Y-m-d"),
                "tahun_penyaluran"              => $form["tahun_penyaluran"],
            ];
        endif;

        // Check if roa & roe exist
        if (array_key_exists("roa", $form["kalkulator"])):
            $saveData["roa"] = round($form["kalkulator"]["roa"], 3);
        endif;

        if (array_key_exists("roe", $form["kalkulator"])):
            $saveData["roe"] = round($form["kalkulator"]["roe"], 3);
        endif;

        // Try to Save
        DB::beginTransaction();

        try {

            // Save data
            $update = KalkulatorModel::where("id", $id)->update($saveData);

            // Save Log
            $saveLog = $this->saveLog('kalkulator_ekonomi', $id, "update record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("pumk.kalkulator.index")->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {
            //throw $th;

            DB::rollBack();

            Log::error('Error updated Kalkulator Ekonomi: ' . $th->getMessage());

            return redirect()->route("pumk.kalkulator.index")->with('error', 'Something went wrong!');
        };
    }

    public function lembaga_penyalur_list(Request $request)
    {
        $tahun = $request->input('tahun');
        $dataReturn = [];

        if (empty($tahun)) return;

        // Unselected lembaga penyalur when its already made in same year!
        $alreadyExistData = KalkulatorModel::whereYear("kalkulator_date", $tahun)->select(["lembaga_penyaluran_pumk_id"])->get();

        // Get data Lembaga Penyalur base on
        $lembagaPenyalur = LembagaPenyalurDetailsModels::where("tahun_penyaluran", $tahun)->whereNotIn("lembaga_penyaluran_pumk_id", $alreadyExistData)->get();

        // Loops through data
        foreach ($lembagaPenyalur as $key => $value) :

            $dataReturn[] = [
                "value" => $value->lembaga_penyaluran_pumk_id,
                "label" => $value->lembaga_penyaluran->nama_lembaga_penyalur
            ];

        endforeach;

        return $dataReturn;
    }

    public function getHistoryLogs($id)
    {

        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "kalkulator_ekonomi")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function delete($id)
    {
        $checkExist = KalkulatorModel::find($id);

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {
            $checkExist->delete();
            $this->deleteLog("kalkulator_ekonomi", $id);
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error update Kalkulator Ekonomi: ' . $th->getMessage());
            return false;
        }
    }

    public function simulasi($id = null)
    {
        $isView = false;
        $lembagaPenyalur = LembagaPenyalurModels::find($id);
        if(!$id) {
            $isView = true;
        }
        return Inertia::render('PUMK/Kalkulator/Simulasi', ['lembaga_penyalur' => $lembagaPenyalur, 'is_view' => $isView]);
    }

    public function getSimulasiData(Request $request)
    {
        $institution = $request->get('institution');
        $currentColIndex = $request->get('currentColIndex');
        $currentYear = $request->get('currentYear');
        $previousYear = $request->get('previousYear');

        $kalkulator = new KalkulatorModel();
        $kalkulatorData = $kalkulator->getKalkulatorData($institution, $currentYear);
        $ikhtisarData = $kalkulator->calculateIkhtisarTable($institution, $currentColIndex, $currentYear, $previousYear);
        $data = array_merge(['current_data' => (empty($kalkulatorData) ? false : true)],$kalkulatorData, $ikhtisarData);

        return response()->json($data);
    }

    public function checkExportData(Request $request)
    {
        $institution = $request->get('institution');
        $yearTypes = $request->get('yearTypes');

        foreach($yearTypes as $yearType):
            $_yearType = json_decode($yearType, true);
            $kalkulator = new KalkulatorModel();
            $kalkulatorData = $kalkulator->getKalkulatorData($institution, $_yearType["year"]);

            if(empty($kalkulatorData))
            {
                return ['status' => false, "tahun" => $_yearType["year"]];
            }
        endforeach;

        return ['status' => true, "tahun" => ""];
    }

    public function exportSimulasiData(Request $request)
    {
        $institution = $request->get('institution');
        $yearTypes = $request->get('yearTypes');

        $lembagaPenyalur = LembagaPenyalurModels::find($institution);
        $kalkulatorLabels = KalkulatorModel::getKalkulatorLabels();

        $columns = [];
        foreach($yearTypes as $colIndex => $yearType):
            $previousYear = 0;
            if($colIndex > 0):
                $previousYear = $yearTypes[$colIndex - 1]["year"] ?? 0;
            endif;
            $kalkulator = new KalkulatorModel();
            $kalkulatorData = $kalkulator->getKalkulatorData($institution, $yearType["year"]);
            if(empty($kalkulatorData))
            {
                continue;
            }
            $ikhtisarData = $kalkulator->calculateIkhtisarTable($institution, $colIndex, $yearType["year"] ?? 0, $previousYear ?? 0);
            $data = array_merge($kalkulatorData, $ikhtisarData);
            $column = [
                'colIndex' => $colIndex,
                'type' => $yearType["type"],
                'year' => $yearType["year"],
                'data' => $data
            ];

            array_push($columns, $column);
        endforeach;

        $data = [
            "lembaga_penyalur" => $lembagaPenyalur->nama_lembaga_penyalur,
            "labels" => $kalkulatorLabels,
            "columns" => $columns
        ];

        return Excel::download(new KalkulatorSimulasiExport($data), 'filename.xlsx');
    }

    public function getFilterYearList()
    {
        $institution = request()->get('institution');
        $years = KalkulatorModel::selectRaw('DISTINCT YEAR(kalkulator_date) as year')->where('lembaga_penyaluran_pumk_id', $institution)->pluck('year');
        $yearsFilter = [];
        foreach($years as $year){
            array_push($yearsFilter, ["value" => $year, "label" => $year]);
        }
        return response()->json($yearsFilter);
    }
}
