<?php

namespace App\Http\Controllers\PUMK\LembagaPenyalur;

use App\Domain\MasterData\Models\Location;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsLocationsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\KartuAngsuran;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class IndexController extends Controller
{
    use NumbersFormat;
    use LogHistoryTraits;

    public function Index()
    {
        return Inertia::render('PUMK/LembagaPenyalur/Index');
    }

    public function masterdata()
    {
        return Inertia::render('PUMK/MasterData/LembagaPenyalur/Index');
    }

    public function masterdata_detail($id)
    {
        if (empty($id)) :
            return redirect()->route("pumk.lembaga-penyalur.masterdata");
        endif;

        // Get Detail PUMK
        $details = LembagaPenyalurModels::where("id", $id)->first();

        if (empty($details)) :
            return redirect()->route("pumk.lembaga-penyalur.masterdata");
        endif;

        // Check if any lembaga details is activate then it cannot deleted
        $checkAssessment = $details->lembaga_penyaluran_details()->pluck('id');

        $checking = Assessment::whereIn("lembaga_penyaluran_details_pumk_id", $checkAssessment)->first();

        $details->deleteable = (empty($checking)) ? true : false;

        return Inertia::render("PUMK/MasterData/LembagaPenyalur/Detail", [
            "details" => $details
        ]);
    }

    public function create()
    {
        return Inertia::render('PUMK/MasterData/LembagaPenyalur/Create');
    }

    public function edit($id)
    {
        // get Details data
        $parentsData = LembagaPenyalurModels::where('id', $id)->first();
        $tables = [];

        if (empty($parentsData)) return redirect()->route("pumk.lembaga-penyalur.index");

        // Serialize tables details
        $detailObject       = $parentsData->lembaga_penyaluran_details;
        $kalkulatorDetail   = $parentsData->kalkulator_ekonomi;

        foreach ($detailObject as $keyDetails => $valueDetails) :

            $tables[$keyDetails]["id"]                  = $valueDetails->id;
            $tables[$keyDetails]["tahunPenyaluran"]     = $valueDetails->tahun_penyaluran;
            $tables[$keyDetails]["jumlahAnggaran"]      = $this->formatThousand($valueDetails->jumlah_anggaran_pumk);
            $tables[$keyDetails]["wilayahPenyaluran"]   = [];
            $tables[$keyDetails]["provinsiPenyaluran"]  = [];
            $tables[$keyDetails]["active"]              = false;

            // Assessment Check
            if (empty($valueDetails->assessment_pumk->id)):
                $tables[$keyDetails]["active"]  = false;
            else :
                $tables[$keyDetails]["active"] = true;
            endif;

            // Kalkulator Ekonomi
            if (empty($kalkulatorDetail)):
                $tables[$keyDetails]["active"] = false;
            else :
                // Check if have thr same year than it flag true
                $years = Carbon::parse($kalkulatorDetail->kalkulator_date)->format("Y");
                $tables[$keyDetails]["active"] = ($years == $valueDetails->tahun_penyaluran) ? true : false;
            endif;

            // Mitra Binaan Check
            if (empty($valueDetails->mitra_binaan)) :
                $tables[$keyDetails]["active"]  = false;
            else :
                $tables[$keyDetails]["active"] = true;
            endif;

            // Kartu Angsuran Check
            if (empty($valueDetails->kartu_angsuran)):
                $tables[$keyDetails]["active"]  = false;
            else :
                $tables[$keyDetails]["active"] = true;
            endif;

            foreach ($valueDetails->lembaga_penyaluran_details_location as $keyLoc => $valueLoc) :

                // Get locations details
                $locationDetails = $valueLoc->locations;

                // Ensure the province is not added more than once for the same keyDetails
                if (!in_array($locationDetails->province, array_column($tables[$keyDetails]["provinsiPenyaluran"], 'province'))) {
                    // Add the province if not already present
                    $tables[$keyDetails]["provinsiPenyaluran"][] = ['province' => $locationDetails->province];
                }

                // Ensure the city is not added more than once for the same keyDetails
                if (!in_array($locationDetails->city, array_column($tables[$keyDetails]["wilayahPenyaluran"], 'city'))) {
                    // Add the city if not already present
                    $tables[$keyDetails]["wilayahPenyaluran"][] = ['city' => $locationDetails->city];
                }
            endforeach;

        endforeach;

        // Create logs
        $this->auditCustomLog(LembagaPenyalurModels::class, "Open Edit Tab", $id);

        return Inertia::render('PUMK/MasterData/LembagaPenyalur/Edit', [
            "forms" => $parentsData,
            "table" => $tables
        ]);
    }

    public function store(Request $request)
    {
        $formsData      = $request->input("form");
        $details        = $request->input("detail");
        $status         = $request->input("status");
        $curUser        = Auth::user();
        $saveData       = [];
        $saveDetails    = [];

        // Save data forms
        $saveData = [
            "nama_lembaga_penyalur"     => $formsData["nama_lembaga_penyalur"],
            "alamat_lembaga_penyalur"   => $formsData["alamat_lembaga_penyalur"],
            "nama_pic"                  => $formsData["nama_pic"],
            "nomor_telepone"            => $formsData["nomor_kontak_pic"],
            "jabatan"                   => "",
            "nama_akun_rekening"        => $formsData["nama_akun_rekening"],
            "nama_bank"                 => $formsData["nama_bank"],
            "nomor_rekening_bank"       => $formsData["nomor_rekening_lembaga"],
            "kantor_cabang_bank"        => "",
            "created_by"                => $curUser->id,
            "updated_by"                => $curUser->id,
            "created_at"                => date("Y-m-d H:i:s"),
            "prihal"                    => $formsData["perihal"],
            "nib"                       => $formsData["nib"],
            "npwp"                      => $formsData["npwp"],
            "status"                    => $status
        ];

        // Loops throughs details
        foreach ($details as $keyDetails => $valueDetails) :

            $saveDetails[$keyDetails] = [
                "lembaga_penyaluran_pumk_id"    => 0,
                "tahun_penyaluran"              => $valueDetails["tahunPenyaluran"],
                "jumlah_anggaran_pumk"          => $this->parseToDecimal($valueDetails["jumlahAnggaran"]),
                "created_by"                    => $curUser->id,
                "updated_by"                    => $curUser->id,
                "created_at"                    => date("Y-m-d H:i:s"),
                "wilayah"                       => [],
                "province"                      => [],
            ];

            // loops province
            foreach ($valueDetails["provinsiPenyaluran"] as $keyProv => $valueProv) :

                $saveDetails[$keyDetails]["province"][] = $valueProv["province"];

            endforeach;

            // loops wilayah
            foreach ($valueDetails["wilayahPenyaluran"] as $keyProv => $valueProv) :

                $saveDetails[$keyDetails]["wilayah"][] = $valueProv["city"];

            endforeach;


        endforeach;

        // Try to Save
        DB::beginTransaction();

        try {

            // Save Parents
            $saveLembaga = LembagaPenyalurModels::create($saveData);

            // Loops for save details
            foreach ($saveDetails as $keyDetails => $valueDetails) :

                if (empty($valueDetails['tahun_penyaluran'])) continue;
                if (empty($valueDetails['jumlah_anggaran_pumk'])) continue;

                // Save the details
                $detailsSave = LembagaPenyalurDetailsModels::create([
                    "lembaga_penyaluran_pumk_id"    => $saveLembaga->id,
                    "tahun_penyaluran"              => $valueDetails["tahun_penyaluran"],
                    "jumlah_anggaran_pumk"          => $this->parseToDecimal($valueDetails["jumlah_anggaran_pumk"]),
                    "created_by"                    => $curUser->id,
                    "updated_by"                    => $curUser->id,
                    "created_at"                    => date("Y-m-d H:i:s"),
                ]);

                $saveLocations = [];

                // Loops for wilayah and province
                foreach ($valueDetails["wilayah"] as $keyWil => $valueWil) :
                    foreach ($valueDetails["province"] as $keyProv => $valueProv) :
                        // Search wilayah and province
                        $searchId = Location::where("city", $valueWil)->where("province", $valueProv)->first();

                        if (empty($searchId->id)) continue;

                        $saveLocations[] = [
                            "lembaga_penyaluran_details_pumk_id" => $detailsSave->id,
                            "locations_id"  => $searchId->id,
                            "created_by"    => $curUser->id,
                            "updated_by"    => $curUser->id,
                            "created_at"    => date("Y-m-d H:i:s")
                        ];
                    endforeach;
                endforeach;

                // Save Location
                $saveLocationsDetail = LembagaPenyalurDetailsLocationsModels::insert($saveLocations);

            endforeach;

            $saveLog = $this->saveLog('lembaga_penyaluran_pumk', $saveLembaga->id, "create new record", $curUser->id);

            DB::commit();

            return redirect()->route("pumk.lembaga-penyalur.masterdata")->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollback();
            Log::error('Error updating Lembaga Penyalur: ' . $th->getMessage());
            return redirect()->route('pumk.lembaga-penyalur.masterdata')->with('error', 'Something wrong!');
        }
    }

    public function list(Request $request)
    {
        $query = LembagaPenyalurModels::query()
            ->leftJoin('lembaga_penyaluran_details_pumk', function ($join) {
                $join->on('lembaga_penyaluran_pumk.id', '=', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id')
                    ->whereNull('lembaga_penyaluran_details_pumk.deleted_at'); // Ensure soft-deleted rows in details are excluded
            })
            ->whereNull('lembaga_penyaluran_pumk.deleted_at') // Ensure soft-deleted rows in lembaga_penyaluran_pumk are excluded
            ->select(
                'lembaga_penyaluran_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
                DB::raw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) as jumlah_penyaluran_pumk')
            )
            ->groupBy(
                'lembaga_penyaluran_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur'
            );


        // Filter by search term if provided
        if ($request->has('search')) {
            $searchTerm = $request->input('search');

            // Filter by text fields directly
            $query->where(function ($q) use ($searchTerm) {
                $q->where('nama_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orWhere('nama_pic', 'like', '%' . $searchTerm . '%')
                    ->orWhere('alamat_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orHavingRaw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) >= ?', [$searchTerm]);
            });
        }

        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun_penyaluran', $request->input('year'));
        }
        $data = $query->orderBy("lembaga_penyaluran_pumk.id", "DESC")->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function detail($id)
    {

        if (empty($id)) :
            return redirect()->route("pumk.lembaga-penyalur.index");
        endif;

        // Get Detail PUMK
        $details = LembagaPenyalurModels::where("id", $id)->first();

        if (empty($details)) :
            return redirect()->route("pumk.lembaga-penyalur.index");
        endif;

        // Create logs
        $this->auditCustomLog(LembagaPenyalurModels::class, "Open Detail Tab");

        return Inertia::render("PUMK/LembagaPenyalur/Detail", [
            "details" => $details
        ]);
    }

    public function list_detail($id, Request $request)
    {
        $query = LembagaPenyalurDetailsModels::query()
            ->select(
                'lembaga_penyaluran_details_pumk.tahun_penyaluran',
                DB::raw('STRING_AGG(locations.province, \',\') as province'),
                DB::raw('STRING_AGG(locations.city, \',\') as city'),
                'lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk as jumlah_anggaran'
            )
            ->where("lembaga_penyaluran_pumk_id", $id)
            ->join('lembaga_penyaluran_details_pumk_locations', function ($join) {
                $join->on('lembaga_penyaluran_details_pumk.id', '=', 'lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id')
                    ->whereNull('lembaga_penyaluran_details_pumk_locations.deleted_at');
            })
            ->join('locations', 'lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')

            // Group by the tahun_penyaluran to aggregate the provinces and cities
            ->groupBy(
                'lembaga_penyaluran_details_pumk.tahun_penyaluran',
                'lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk',
            );

        // Paginate the results
        $data = $query->paginate($request->get('per_page', 10));

        // Reinitialize
        foreach ($data as $key => $value) :
            // Rearrange
            $province = implode(", ", array_unique(explode(",", $value["province"])));
            $wilayah = implode(", ", array_unique(explode(",", $value["city"])));

            $value["province"] = $province;
            $value["city"] = $wilayah;
        endforeach;

        // Return the paginated data
        return [
            'data' => $data
        ];
    }

    public function update(Request $request)
    {
        $formsData      = $request->input("form");
        $details        = $request->input("detail");
        $idParents      = $request->input("id");
        $status         = $request->input("status");
        $curUser        = Auth::user();
        $saveData       = [];
        $saveDetails    = [];
        $activeData     = [];
        $updateAssessment = [];

        // Save data forms
        $saveData = [
            "nama_lembaga_penyalur"     => $formsData["nama_lembaga_penyalur"],
            "alamat_lembaga_penyalur"   => $formsData["alamat_lembaga_penyalur"],
            "nama_pic"                  => $formsData["nama_pic"],
            "nomor_telepone"            => $formsData["nomor_kontak_pic"],
            "jabatan"                   => "",
            "nama_akun_rekening"        => $formsData["nama_akun_rekening"],
            "nama_bank"                 => $formsData["nama_bank"],
            "nomor_rekening_bank"       => $formsData["nomor_rekening_lembaga"],
            "kantor_cabang_bank"        => "",
            "updated_by"                => $curUser->id,
            "updated_at"                => date("Y-m-d H:i:s"),
            "prihal"                    => $formsData["perihal"],
            "status"                    => $status
        ];

        // Loops throughs details
        foreach ($details as $keyDetails => $valueDetails) :

            $saveDetails[$keyDetails] = [
                "id"                            => $valueDetails["id"],
                "lembaga_penyaluran_pumk_id"    => $idParents,
                "tahun_penyaluran"              => $valueDetails["tahunPenyaluran"],
                "jumlah_anggaran_pumk"          => $this->parseToDecimal($valueDetails["jumlahAnggaran"]),
                "created_by"                    => $curUser->id,
                "updated_by"                    => $curUser->id,
                "created_at"                    => date("Y-m-d H:i:s"),
                "wilayah"                       => [],
                "province"                      => [],
            ];

            if ($valueDetails["id"] != 0) $activeData[] = $valueDetails["id"];

            // loops province
            foreach ($valueDetails["provinsiPenyaluran"] as $keyProv => $valueProv) :

                $saveDetails[$keyDetails]["province"][] = $valueProv["province"];

            endforeach;

            // loops wilayah
            foreach ($valueDetails["wilayahPenyaluran"] as $keyProv => $valueProv) :

                $saveDetails[$keyDetails]["wilayah"][] = $valueProv["city"];

            endforeach;

            // Need to update assessment data
            if ($valueDetails["active"]):
                $updateAssessment[] = [
                    "lembaga_penyaluran_details_pumk_id"    => $valueDetails["id"],
                    "tahun_penyaluran"      => $valueDetails["tahunPenyaluran"],
                    "jumlah_anggaran"       => $this->parseToDecimal($valueDetails["jumlahAnggaran"]),
                    "alamat_lembaga"        => $formsData["alamat_lembaga_penyalur"],
                    "nama_lembaga"          => $formsData["nama_lembaga_penyalur"]
                ];
            endif;

        endforeach;

        // Try to Save
        DB::beginTransaction();

        try {

            // Save Parents
            $search = LembagaPenyalurModels::find($idParents);

            // Check id not active then delete it
            $diffrent = array_values(array_diff($search->lembaga_penyaluran_details()->pluck('id')->toArray(), $activeData));

            // Updated parents
            $updateLembaga = $search->update($saveData);

            // Deletes all region selected and refresh it for new one!
            foreach ($search->lembaga_penyaluran_details as $keyDetails => $valueDetails) :
                $valueDetails->lembaga_penyaluran_details_location()->delete();
            endforeach;

            // If theres un affective data then delete it!
            if (!empty($diffrent)):
                $listDetails = $search->lembaga_penyaluran_details()->where("id", $diffrent)->get();

                foreach ($listDetails as $key => $value) :
                    // Deleted the lembaga_penyalur_details
                    $value->delete();
                endforeach;

            endif;

            // Save and update the new data
            foreach ($saveDetails as $keyDetails => $valueDetails) :

                if (empty($valueDetails['tahun_penyaluran'])) continue;
                if (empty($valueDetails['jumlah_anggaran_pumk'])) continue;

                // Save/update the details
                if ($valueDetails["id"] > 0):
                    $detailsSave = LembagaPenyalurDetailsModels::where("id", $valueDetails["id"])->update([
                        "lembaga_penyaluran_pumk_id"    => $idParents,
                        "tahun_penyaluran"              => $valueDetails["tahun_penyaluran"],
                        "jumlah_anggaran_pumk"          => $this->parseToDecimal($valueDetails["jumlah_anggaran_pumk"]),
                        "updated_by"                    => $curUser->id,
                        "created_at"                    => date("Y-m-d H:i:s"),
                        "updated_at"                    => date("Y-m-d H:i:s")
                    ]);
                else :
                    $detailsSave = LembagaPenyalurDetailsModels::create([
                        "lembaga_penyaluran_pumk_id"    => $idParents,
                        "tahun_penyaluran"              => $valueDetails["tahun_penyaluran"],
                        "jumlah_anggaran_pumk"          => $this->parseToDecimal($valueDetails["jumlah_anggaran_pumk"]),
                        "created_by"                    => $curUser->id,
                        "updated_by"                    => $curUser->id,
                        "created_at"                    => date("Y-m-d H:i:s"),
                    ]);
                endif;

                $saveLocations = [];

                // Loops for wilayah and province
                foreach ($valueDetails["wilayah"] as $keyWil => $valueWil) :
                    foreach ($valueDetails["province"] as $keyProv => $valueProv) :
                        // Search wilayah and province
                        $searchId = Location::where("city", $valueWil)->where("province", $valueProv)->first();

                        if (empty($searchId->id)) continue;

                        $saveLocations[] = [
                            "lembaga_penyaluran_details_pumk_id" => ($valueDetails["id"] > 0) ? $valueDetails["id"] : $detailsSave->id,
                            "locations_id"  => $searchId->id,
                            "created_by"    => $curUser->id,
                            "updated_by"    => $curUser->id,
                            "created_at"    => date("Y-m-d H:i:s")
                        ];
                    endforeach;
                endforeach;

                // Save Location
                $saveLocationsDetail = LembagaPenyalurDetailsLocationsModels::insert($saveLocations);

            endforeach;

            // Foreach if any assessment need to be updated!
            if (!empty($updateAssessment)):
                foreach ($updateAssessment as $key => $value) :

                    Assessment::where("lembaga_penyaluran_details_pumk_id", $value["lembaga_penyaluran_details_pumk_id"])->update([
                        "alamat_lembaga" => $value["alamat_lembaga"],
                        "jumlah_anggaran" => (int)$value["jumlah_anggaran"],
                        "tahun_penyaluran" => $value["tahun_penyaluran"],
                        "nama_lembaga" => $value["nama_lembaga"],
                    ]);

                endforeach;
            endif;

            $saveLog = $this->saveLog('lembaga_penyaluran_pumk', $idParents, "update record", $curUser->id);

            DB::commit();

            return redirect()->route('pumk.lembaga-penyalur.masterdata')->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollback();
            // Optionally log the error for debugging
            Log::error('Error updating Lembaga Penyalur: ' . $th->getMessage());
            return redirect()->route('pumk.lembaga-penyalur.masterdata')->with('error', 'Something wrong!');
        }
    }

    public function delete($id)
    {
        // Save Parents
        $lembagaPenyalur = LembagaPenyalurModels::find($id);

        if (empty($lembagaPenyalur)) return;

        DB::beginTransaction();

        try {

            $lembagaPenyalur->delete();

            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            return false;
            //throw $th;
        }
    }

    public function getHistoryLogs($id)
    {
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "lembaga_penyaluran_pumk")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function checkunique(Request $request)
    {

        $npwp   = $request->input("npwp");
        $nib    = $request->input("nib");

        if (empty($npwp) || empty($nib)) return;

        // Check if alreadu exist Lembaga Penyalur with NPWP & NIB exact same
        $check = LembagaPenyalurModels::where("npwp",  $npwp)->where("nib", $nib)->first();

        return ["exist" => (empty($check)) ? false : true];
    }

    public function getListDetails(Request $request)
    {

        $tahun  = $request->input("tahun");
        $mode   = $request->input("mode");
        $dataSend = [];

        if (empty($tahun)) return [];

        // Make sure not selected already selected lembaga_penyaluran_details
        $assessments = Assessment::pluck('lembaga_penyaluran_details_pumk_id')->toArray();

        // Now get available data in Lembaga_penyaluran_details
        $lembaga_penyaluran_details = LembagaPenyalurDetailsModels::whereNotIn("id", $assessments)->where("tahun_penyaluran", $tahun)->get();

        foreach ($lembaga_penyaluran_details as $key => $value) :

            $dataSend[$key]["value"] = $value->id;
            $dataSend[$key]["label"] = $value->lembaga_penyaluran->nama_lembaga_penyalur;
            $dataSend[$key]["address"] = $value->lembaga_penyaluran->alamat_lembaga_penyalur;
            $dataSend[$key]["anggaran"] = $this->formatThousand($value->jumlah_anggaran_pumk);

        endforeach;

        // Added already selected if mode is edit!
        if ($mode == "edit"):

            // Find assessment with lembaga_penyaluran_details_id
            $assessments = Assessment::where("lembaga_penyaluran_details_pumk_id", $assessments)->first();

            // Check if the year selected before is same as new one
            if ($assessments->lembaga_penyaluran_details_pumk->tahun_penyaluran == $tahun):
                $dataSend[] = [
                    "value"     => (int)$assessments->lembaga_penyaluran_details_pumk->id,
                    "label"     => $assessments->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur,
                    "address"   => $assessments->lembaga_penyaluran_details_pumk->lembaga_penyaluran->alamat_lembaga_penyalur,
                    "anggaran"  => $this->formatThousand($assessments->lembaga_penyaluran_details_pumk->jumlah_anggaran_pumk)
                ];
            endif;

        endif;

        return $dataSend;
    }

    // public function getListDetails(Request $request)
    // {
    //     $tahun  = $request->input("tahun");
    //     $mode   = $request->input("mode");
    //     $dataSend = [];

    //     if (empty($tahun)) return [];

    //     // Now get available data in Lembaga_penyaluran_details
    //     $lembagaPenyaluranDetails = LembagaPenyalurDetailsModels::where("tahun_penyaluran", $tahun)
    //         ->with('lembaga_penyaluran') // Eager load related lembaga_penyaluran to avoid N+1 query issue
    //         ->get();

    //     foreach ($lembagaPenyaluranDetails as $key => $value) :
    //         $dataSend[$key]["value"] = $value->id;
    //         $dataSend[$key]["label"] = $value->lembaga_penyaluran->nama_lembaga_penyalur;
    //         $dataSend[$key]["address"] = $value->lembaga_penyaluran->alamat_lembaga_penyalur;
    //         $dataSend[$key]["anggaran"] = $this->formatThousand($value->jumlah_anggaran_pumk);
    //     endforeach;

    //     // Added already selected if mode is edit!
    //     if ($mode == "edit") :
    //         // Get the currently selected lembaga_penyaluran_details (if applicable)
    //         $selectedDetail = $request->input("selected_detail");

    //         // If a selected detail exists and it matches the year, add it to the response
    //         if ($selectedDetail) :
    //             $selectedDetail = LembagaPenyalurDetailsModels::with('lembaga_penyaluran')
    //                 ->where("id", $selectedDetail)
    //                 ->where("tahun_penyaluran", $tahun)
    //                 ->first();

    //             if ($selectedDetail) :
    //                 $dataSend[] = [
    //                     "value"     => $selectedDetail->id,
    //                     "label"     => $selectedDetail->lembaga_penyaluran->nama_lembaga_penyalur,
    //                     "address"   => $selectedDetail->lembaga_penyaluran->alamat_lembaga_penyalur,
    //                     "anggaran"  => $this->formatThousand($selectedDetail->jumlah_anggaran_pumk)
    //                 ];
    //             endif;
    //         endif;
    //     endif;

    //     return $dataSend;
    // }

    // public function getListDetailsLembaga(Request $request)
    // {
    //     $tahun = $request->input("tahun");
    //     $mode = $request->input("mode");
    //     $dataSend = [];

    //     if (empty($tahun)) return [];

    //     // Now get available data in Lembaga_penyaluran_details
    //     $lembagaPenyaluranDetails = LembagaPenyalurDetailsModels::where('tahun_penyaluran', $tahun)
    //     ->with([
    //         'lembaga_penyaluran',
    //         'lembaga_penyaluran_details_location.locations' => function ($query) {
    //             $query->select('id', 'village', 'district', 'city', 'province', 'postal_code', 'region');
    //         }
    //     ])
    //     ->get();
    //     // dd($lembagaPenyaluranDetails);
    //     foreach ($lembagaPenyaluranDetails as $item) {
    //         // dd($item->lembaga_penyaluran_pumk_id);
    //         $parentsData = LembagaPenyalurModels::where('id', $item->id)->first();

    //         $detailObject = $parentsData->lembaga_penyaluran_details;
    //         foreach ($detailObject as $keyDetails => $valueDetails) {

    //             // Accumulate tahun_penyaluran
    //             // if (!in_array($valueDetails->tahun_penyaluran, $parentsData->tahun_penyaluran)) {
    //             $parentsData->tahun_penyaluran = $valueDetails->tahun_penyaluran;
    //             // }

    //             // Accumulate jumlah_anggaran_pumk
    //             $parentsData->jumlah_anggaran_pumk += $valueDetails->jumlah_anggaran_pumk;

    //             foreach ($valueDetails->lembaga_penyaluran_details_location as $keyLoc => $valueLoc) {

    //                 // Get location details
    //                 $locationDetails = $valueLoc->locations;

    //                 // Ensure the province is not added more than once
    //                 // if (!in_array($locationDetails->province, array_column($parentsData->provinsi_penyaluran, 'province'))) {
    //                 // $parentsData->provinsi_penyaluran= ['province' => $locationDetails->province];
    //                 $parentsData->provinsi_penyaluran = $locationDetails->province;
    //                 // }

    //                 // Ensure the city is not added more than once
    //                 // if (!in_array($locationDetails->city, array_column($parentsData->wilayah_penyaluran, 'city'))) {
    //                 // $parentsData->wilayah_penyaluran= ['city' => $locationDetails->city];
    //                 $parentsData->wilayah_penyaluran =  $locationDetails->city;
    //                 // }
    //             }
    //         }

    //         $item->wilayah_penyaluran = $parentsData->wilayah_penyaluran;
    //         $item->provinsi_penyaluran = $parentsData->provinsi_penyaluran;
    //         // dd($parentsData);

    //     }

    //     foreach ($lembagaPenyaluranDetails as $key => $value) :
    //         $locationData = [];

    //         // Check and gather location data if available
    //         if ($value->locations) {
    //             foreach ($value->locations as $location) {
    //                 $locationData[] = [
    //                     'village' => $location->village,
    //                     'district' => $location->district,
    //                     'city' => $location->city,
    //                     'province' => $location->province,
    //                     'postal_code' => $location->postal_code,
    //                     'region' => $location->region,
    //                 ];
    //             }
    //         }

    //         // Add data to the response
    //         $dataSend[$key] = [
    //             "value" => $value->id,
    //             "label" => $value->lembaga_penyaluran->nama_lembaga_penyalur,
    //             "address" => $value->lembaga_penyaluran->alamat_lembaga_penyalur,
    //             "anggaran" => $this->formatThousand($value->jumlah_anggaran_pumk),
    //             "wilayah_penyaluran" => $value->wilayah_penyaluran, // Include location data
    //         ];
    //     endforeach;

    //     // dd($dataSend);
    //     return $dataSend;
    // }

    public function getListDetailsLembaga(Request $request)
    {
        $tahun = $request->input("tahun");
        if (empty($tahun)) return [];

        $dataSend = [];

        // Get Already have record in Kartu Angusaran for excluding ids!
        $listKA = KartuAngsuran::pluck('id_lembaga_penyaluran_details_pumk');

        // Fetch `lembaga_penyalur_details` with required conditions
        $lembagaPenyaluranDetails = LembagaPenyalurDetailsModels::where('tahun_penyaluran', $tahun)
            ->whereNotIn("id", $listKA)
            // ->whereHas('bast', function ($query) {
            //     // Include only records with status 'selesai' in the `bast_pumk` table
            //     $query->where('status', 'selesai');
            // })
            // ->whereDoesntHave('kartu_angsuran', function ($query) use ($tahun) {
            // Exclude records that exist in `kartu_angsuran_pumk` for the selected year
            // $query->whereYear('created_at', $tahun);
            // })
            ->with([
                'lembaga_penyaluran',
                'lembaga_penyaluran_details_location.locations' => function ($query) {
                    $query->select('id', 'village', 'district', 'city', 'province', 'postal_code', 'region');
                }
            ])
            ->get();

        foreach ($lembagaPenyaluranDetails as $key => $value) {
            $locationData = [];
            if ($value->lembaga_penyaluran_details_location) {
                foreach ($value->lembaga_penyaluran_details_location as $locationDetail) {
                    $location = $locationDetail->locations;
                    if ($location) {
                        $locationData[] = [
                            'village' => $location->village,
                            'district' => $location->district,
                            'city' => $location->city,
                            'province' => $location->province,
                            'postal_code' => $location->postal_code,
                            'region' => $location->region,
                        ];
                    }
                }
            }

            $dataSend[$key] = [
                "value" => $value->id,
                "label" => $value->lembaga_penyaluran->nama_lembaga_penyalur,
                "address" => $value->lembaga_penyaluran->alamat_lembaga_penyalur,
                "anggaran" => $this->formatThousand($value->jumlah_anggaran_pumk ?? 0),
                "wilayah_penyaluran" => $locationData,
            ];
        }

        return $dataSend;
    }

    public function getListDetailsLembagaMitra(Request $request)
    {
        $tahun = $request->input("tahun");
        // dd( $request);
        if (empty($tahun)) return [];

        $dataSend = [];

        // dd( $tahun );
        // Fetch `lembaga_penyalur_details` with required conditions
        // try {

        //     // Unselected lembaga penyalur when its already made in same year!


        //     // Get data Lembaga Penyalur base on


        //     $lembagaPenyaluranDetails = LembagaPenyalurDetailsModels::where('tahun_penyaluran', $tahun)
        //         // ->whereHas('spm_pum', function ($query) {
        //         //     // Include only records with status 'selesai' in the `bast_pumk` table
        //         //     $query->where('status', 'selesai');
        //         // })
        //         // ->whereDoesntHave('kartu_angsuran', function ($query) use ($tahun) {
        //         // Exclude records that exist in `kartu_angsuran_pumk` for the selected year
        //         // $query->whereYear('created_at', $tahun);
        //         // })
        //         ->with([
        //             'lembaga_penyaluran',
        //             'lembaga_penyaluran_details_location.locations' => function ($query) {
        //                 $query->select('id', 'village', 'district', 'city', 'province', 'postal_code', 'region');
        //             }
        //         ])
        //         ->get();
        //         // ->toArray();
        //     $alreadyExistData=[];
        //     // dd($lembagaPenyaluranDetails);
        //     // $alreadyExistData = MitraBinaanModels::where("id_lembaga_penyalur_details", $lembagaPenyaluranDetails->id)->select(["lembaga_penyaluran_pumk_id"])->get();
        //     foreach ($lembagaPenyaluranDetails as $detail) {
        //         // Access the `id` of each lembaga_penyaluran_detail
        //         $id = $detail->id;

        //         // Query for already existing data
        //         $alreadyExistData = MitraBinaanModels::where("id_lembaga_penyalur_details", $id)
        //             // ->select(["lembaga_penyaluran_pumk_id"])
        //             ->get();

        //         // Output for debugging
        //         // dd($alreadyExistData);
        //     }
        //     // dd($alreadyExistData);

        //     $lembagaPenyalur = LembagaPenyalurDetailsModels::where("id", $alreadyExistData)->whereNotIn("lembaga_penyaluran_pumk_id", $alreadyExistData)->get();

        //     dd($lembagaPenyaluranDetails);
        //     foreach ($lembagaPenyaluranDetails as $key => $value) {
        //         $locationStrings = []; // Array to hold each location's string representation
        //         if ($value->lembaga_penyaluran_details_location) {
        //             foreach ($value->lembaga_penyaluran_details_location as $locationDetail) {
        //                 $location = $locationDetail->locations;
        //                 if ($location) {
        //                     // Combine location details into a single string
        //                     $locationStrings[] = implode(', ', [
        //                         // $location->village,
        //                         // $location->district,
        //                         $location->city,
        //                         // $location->province,
        //                         // $location->postal_code,
        //                         // $location->region
        //                     ]);
        //                 }
        //             }
        //         }

        //         // Combine all location strings into one, divided by ", "
        //         $allLocations = implode(', ', $locationStrings);

        //         $dataSend[$key] = [
        //             "value" => $value->id,
        //             "label" => $value->lembaga_penyaluran->nama_lembaga_penyalur,
        //             "address" => $value->lembaga_penyaluran->alamat_lembaga_penyalur,
        //             "anggaran" => $this->formatThousand($value->jumlah_anggaran_pumk ?? 0),
        //             "wilayah_penyaluran" => $allLocations,
        //         ];
        //     }

        //     return $dataSend;
        // }
        try {
            // Step 1: Get Lembaga Penyalur Details for the specified year
            $lembagaPenyaluranDetails = LembagaPenyalurDetailsModels::where('tahun_penyaluran', $tahun)
                ->with([
                    'lembaga_penyaluran',
                    'lembaga_penyaluran_details_location.locations' => function ($query) {
                        $query->select('id', 'village', 'district', 'city', 'province', 'postal_code', 'region');
                    }
                ])
                ->get();

            // dd($lembagaPenyaluranDetails);
            // Step 2: Collect IDs from Lembaga Penyalur Details
            $lembagaPenyaluranIds = $lembagaPenyaluranDetails->pluck('id')->toArray();

            // Step 3: Get IDs of records that already exist in MitraBinaanModels
            $alreadyExistData = MitraBinaanModels::whereIn('id_lembaga_penyalur_details', $lembagaPenyaluranIds)
                ->pluck('id_lembaga_penyalur_details') // Get only the IDs
                ->toArray();
            // dd($lembagaPenyaluranDetails);
            // Step 4: Filter out the already existing records
            $lembagaPenyalur = LembagaPenyalurDetailsModels::whereIn('id', $lembagaPenyaluranIds)
                ->whereNotIn('id', $alreadyExistData)
                ->get();

            // Debug the final filtered result
            foreach ($lembagaPenyalur as $key => $value) {
                $locationStrings = []; // Array to hold each location's string representation
                if ($value->lembaga_penyaluran_details_location) {
                    foreach ($value->lembaga_penyaluran_details_location as $locationDetail) {
                        $location = $locationDetail->locations;
                        if ($location) {
                            // Combine location details into a single string
                            $locationStrings[] = implode(', ', [
                                // $location->village,
                                // $location->district,
                                $location->city,
                                // $location->province,
                                // $location->postal_code,
                                // $location->region
                            ]);
                        }
                    }
                }

                // Combine all location strings into one, divided by ", "
                $allLocations = implode(', ', $locationStrings);

                $dataSend[$key] = [
                    "value" => $value->id,
                    "label" => $value->lembaga_penyaluran->nama_lembaga_penyalur,
                    "address" => $value->lembaga_penyaluran->alamat_lembaga_penyalur,
                    "anggaran" => $this->formatThousand($value->jumlah_anggaran_pumk ?? 0),
                    "wilayah_penyaluran" => $allLocations,
                ];
            }
            return $dataSend;
        } catch (\Throwable $th) {
            return $dataSend = $th->getMessage();
        }
    }
}
