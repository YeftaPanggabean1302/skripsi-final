<?php

namespace App\Http\Controllers\PUMK\MasterData\KartuAngsuran;

use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\KartuAngsuran;
use App\Domain\PUMK\MasterData\Models\KartuAngsuranDetail;
use App\Domain\PUMK\MasterData\Models\KartuAngsuranJadwal;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use ZipArchive;

class IndexController extends Controller
{
    use LogHistoryTraits;
    use NumbersFormat;

    public function index()
    {
        return Inertia::render('PUMK/MasterData/KartuAngsuran/Index');
    }

    public function view_only()
    {
        return Inertia::render('PUMK/KartuAngsuran/Index');
    }

    public function list(Request $request)
    {
        $query = KartuAngsuran::query()
            ->select(
                'kartu_angsuran_pumk.*',
                DB::raw('CASE
                    WHEN kartu_angsuran_pumk.angsuran = 0 THEN \'Full Payment\'
                    WHEN kartu_angsuran_pumk.angsuran = 1 THEN \'Bulanan\'
                    WHEN kartu_angsuran_pumk.angsuran = 3 THEN \'Triwulan\'
                    WHEN kartu_angsuran_pumk.angsuran = 6 THEN \'Semester\'
                    WHEN kartu_angsuran_pumk.angsuran = 12 THEN \'Tahunan\'
                    ELSE CAST(kartu_angsuran_pumk.angsuran AS VARCHAR)
                END as pembayaran_angsuran'),
                'details.tahun_penyaluran',
                'details.jumlah_anggaran_pumk',
                'lembaga.nama_lembaga_penyalur'
            )
            ->leftJoin('lembaga_penyaluran_details_pumk as details', 'kartu_angsuran_pumk.id_lembaga_penyaluran_details_pumk', '=', 'details.id')
            ->leftJoin('lembaga_penyaluran_pumk as lembaga', 'details.lembaga_penyaluran_pumk_id', '=', 'lembaga.id');

        // Filter by search term if provided
        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('kartu_angsuran_pumk.suku_bunga', 'like', '%' . $search . '%')
                    ->orWhere('kartu_angsuran_pumk.jangka_waktu_pembayaran', 'like', '%' . $search . '%')
                    ->orWhere('kartu_angsuran_pumk.angsuran', 'like', '%' . $search . '%')
                    ->orWhere('kartu_angsuran_pumk.status', 'like', '%' . $search . '%')
                    ->orWhere('details.tahun_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere('details.jumlah_anggaran_pumk', 'like', '%' . $search . '%')
                    ->orWhere('lembaga.nama_lembaga_penyalur', 'like', '%' . $search . '%')
                    ->orWhere('kartu_angsuran_pumk.created_at', 'like', '%' . $search . '%')
                    ->orWhere('kartu_angsuran_pumk.updated_at', 'like', '%' . $search . '%');
            });
        }

        // Filter by year (using `tahun_penyaluran` or `created_at`/`updated_at`) if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $year = $request->input('year');
            $query->where(function ($q) use ($year) {
                $q->where('details.tahun_penyaluran', $year)
                    ->orWhereYear('kartu_angsuran_pumk.created_at', $year)
                    ->orWhereYear('kartu_angsuran_pumk.updated_at', $year);
            });
        }

        // Filter by status  if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $status = $request->input('status');
            $query->where('kartu_angsuran_pumk.status', $status);
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :

            if (in_array($request->input('sortColumn'), ['tahun_penyaluran', 'jumlah_anggaran_pumk'])) :
                $query->orderBy("details." . $request->input('sortColumn'), $request->input("sortOrder"));

            elseif (in_array($request->input('sortColumn'), ['nama_lembaga_penyalur'])) :
                $query->orderBy("lembaga." . $request->input('sortColumn'), $request->input("sortOrder"));
            else :
                $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
            endif;


        else :
            $query->orderBy('kartu_angsuran_pumk.id', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        return response()->json([
            'data' => $data
        ]);
    }

    public function create()
    {
        return Inertia::render('PUMK/MasterData/KartuAngsuran/Create');
    }

    public function store(Request $request)
    {
        $formsData          = $request->input("form");
        $tableDetail        = $request->input("detail");
        $tableDetailsJadwal = $request->input("detailJadwal");
        $status             = $request->input("status");
        $curUser            = Auth::user();
        $saveData           = [];
        $saveDetails        = [];

        // Save data forms
        $saveData = [
            "id_lembaga_penyaluran_details_pumk"    => $formsData['lembaga_penyaluran_details_id'], // Assuming you associate details with this ID
            "suku_bunga"                            => $formsData["suku_bunga"],
            "tahun"                                 => $formsData["tahun_penyaluran"],
            "jangka_waktu_pembayaran"               => $formsData["jangka_waktu"],
            "angsuran"                              => $formsData["periode_pembayaran"],
            "persentase_jasa_admin_porsi_BUMN"      => $formsData["persentase_jasa_admin_porsi_BUMN"],
            "persentase_jasa_admin_porsi_BAV_PMVD"  => $formsData["persentase_jasa_admin_porsi_BAV_PMVD"],
            "grace_periode"                         => (int) $formsData["grace_periode"],
            "total_bayar_ke_SMI"                    => $this->parseToDecimal($formsData["nilai_pembayaran_ke_SMI"]),
            "status"                                => $status,
            "created_by"                            => $curUser->id,
            "updated_by"                            => $curUser->id,
            "created_at"                            => date("Y-m-d H:i:s"),
            "updated_at"                            => date("Y-m-d H:i:s"),
            "tanggal_mulai_angsuran"                => Carbon::parse($formsData['tanggal_mulai_angsuran'])->format("Y-m-d"),
        ];

        // Save rows for kartu_angsuran_pumk and kartu_angsuran_details_pumk
        $saveAngsuran = [];
        $saveAngsuranDetails = [];

        foreach ($tableDetail as $keyDetail => $detail) {
            // Save the main kartu_angsuran_pumk
            $saveAngsuran[] = [
                "angsuran_ke"                   => $detail["angsuran_ke"],
                "bulan"                         => !empty($detail["bulan"]) ? $detail["bulan"] : "",
                "bunga"                         => $this->parseToDecimal($detail["bunga"]),
                "pokok"                         => $this->parseToDecimal($detail["pokok"]),
                "nilai_angsuran_per_bulan"      => $this->parseToDecimal($detail["nilai_angsuran_per_bulan"]),
                "jasa_admin_porsi_BUMN"         => $this->parseToDecimal($detail["jasa_admin_porsi_BUMN"]),
                "jasa_admin_porsi_BAV_PMVD"     => $this->parseToDecimal($detail["jasa_admin_porsi_BAV_PMVD"]),
                "total_bayar_ke_SMI"            => $this->parseToDecimal($detail["total_bayar_ke_SMI"]),
                "sisa_pokok"                    => $this->parseToDecimal($detail["sisa_pokok"]),
                "created_by"                    => $curUser->id,
                "updated_by"                    => $curUser->id,
                "created_at"                    => date("Y-m-d H:i:s"),
                "updated_at"                    => date("Y-m-d H:i:s")
            ];
        }

        foreach ($tableDetailsJadwal as $keyJadwal => $jadwal) {
            $jatuh_tempo = (empty($jadwal['jatuh_tempo'])) ? date("Y-m-d") : Carbon::parse($jadwal['jatuh_tempo']);
            $now = Carbon::now();
            $daysDifference = $now->diffInWeekdays($jatuh_tempo);
            $status = "jatuh tempo";
            if($now->startOfDay()->lte($jatuh_tempo->startOfDay()) && $daysDifference >= 0){
                $status = "belum jatuh tempo";
            }

            // Save kartu_angsuran_details_pumk
            $saveAngsuranDetails[] = [
                "angsuran_ke"                   => (int)  $jadwal['angsuran_ke'],
                "bulan"                         => !empty($jadwal["bulan"]) ? $jadwal["bulan"] : "",
                "bunga"                         => $this->parseToDecimal($jadwal['bunga']),
                "pokok"                         => $this->parseToDecimal($jadwal['pokok']),
                "nilai_angsuran_per_bulan"      => $this->parseToDecimal($jadwal['nilai_angsuran_per_bulan']),
                "jasa_admin_porsi_BUMN"         => $this->parseToDecimal($jadwal['jasa_admin_porsi_BUMN']),
                "jasa_admin_porsi_BAV_PMVD"     => $this->parseToDecimal($jadwal['jasa_admin_porsi_BAV_PMVD']),
                "total_bayar_ke_SMI"            => $this->parseToDecimal($jadwal['total_bayar_ke_SMI']),
                "sisa_pokok"                    => $this->parseToDecimal($jadwal['sisa_pokok']),
                "jatuh_tempo"                   => $jatuh_tempo,
                "status"                        => $status,
                "created_by"                    => $curUser->id,
                "updated_by"                    => $curUser->id,
                "created_at"                    => date("Y-m-d H:i:s"),
                "updated_at"                    => date("Y-m-d H:i:s"),
            ];
        }

        DB::beginTransaction();

        try {
            // Save the main data
            $saveKa = KartuAngsuran::create($saveData);

            // Add the id_angsuran to each item in saveAngsuran
            $idAngsuran = $saveKa->id; // Get the ID of the created record
            foreach ($saveAngsuran as &$angsuran) {
                $angsuran['id_kartu_angsuran'] = $idAngsuran;
            }

            foreach ($saveAngsuranDetails as &$angsuran) {
                $angsuran['id_kartu_angsuran'] = $idAngsuran;
            }

            // Insert into kartu_angsuran_pumk
            KartuAngsuranDetail::insert($saveAngsuran);

            // // Insert into kartu_angsuran_details_pumk
            KartuAngsuranJadwal::insert($saveAngsuranDetails);

            // // Log the action
            $saveLog = $this->saveLog('kartu_angsuran_pumk', $saveKa->id, "create new record status: " . $status,   $curUser->id);

            // // Commit the transaction
            DB::commit();

            return redirect()->route("pumk.kartu-angsuran.index")->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollback();
            Log::error('Error updating Kartu Angsuran: ' . $th->getMessage());
            return redirect()->route('pumk.kartu-angsuran.index')->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {

        if (empty($id)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        $details = KartuAngsuran::query()
            ->select(
                'kartu_angsuran_pumk.*',
                'details.tahun_penyaluran',
                'details.jumlah_anggaran_pumk',
                'lembaga.nama_lembaga_penyalur',
                'lembaga.alamat_lembaga_penyalur',
            )
            ->leftJoin('lembaga_penyaluran_details_pumk as details', 'kartu_angsuran_pumk.id_lembaga_penyaluran_details_pumk', '=', 'details.id')
            ->leftJoin('lembaga_penyaluran_pumk as lembaga', 'details.lembaga_penyaluran_pumk_id', '=', 'lembaga.id')
            ->where('kartu_angsuran_pumk.id', $id)
            ->first();

        if (empty($details)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        // Create logs
        $this->auditCustomLog(KartuAngsuran::class, "Open Detail Tab", $id);

        return Inertia::render("PUMK/MasterData/KartuAngsuran/Detail", [
            "details" => $details
        ]);
    }

    public function detail_only($id)
    {
        if (empty($id)) :
            return redirect()->route("pumk.kartu-angsuran-view.index");
        endif;

        $details = KartuAngsuran::query()
            ->select(
                'kartu_angsuran_pumk.*',
                'details.tahun_penyaluran',
                'details.jumlah_anggaran_pumk',
                'lembaga.nama_lembaga_penyalur',
                'lembaga.alamat_lembaga_penyalur',
            )
            ->leftJoin('lembaga_penyaluran_details_pumk as details', 'kartu_angsuran_pumk.id_lembaga_penyaluran_details_pumk', '=', 'details.id')
            ->leftJoin('lembaga_penyaluran_pumk as lembaga', 'details.lembaga_penyaluran_pumk_id', '=', 'lembaga.id')
            ->where('kartu_angsuran_pumk.id', $id)
            ->first();

        if (empty($details)) :
            return redirect()->route("pumk.kartu-angsuran-view.index");
        endif;

        // Create logs
        $this->auditCustomLog(KartuAngsuran::class, "Open View detail Tab", $id);

        return Inertia::render("PUMK/KartuAngsuran/Detail", [
            "details" => $details
        ]);
    }

    public function detailAngsuran($id)
    {
        if (empty($id)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        $angsuranDetails = DB::table('kartu_angsuran_details_pumk')
            ->where('id_kartu_angsuran', $id)
            ->whereNull('deleted_at')
            ->paginate(10);

        if (empty($angsuranDetails)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        return [
            "data" => $angsuranDetails
        ];
    }

    public function jadwalAngsuran($id, Request $request)
    {

        if (empty($id)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        $query = KartuAngsuranJadwal::where('id_kartu_angsuran', $id)
            ->select(["jadwal_angsuran_pumk.*"]);

        if ($request->get('isPagination') == "true"):
            // Paginate the results
            $angsuranDetails = $query->paginate($request->get('per_page', 10));
        else:
            $angsuranDetails = $query->paginate($query->get()->count());
        endif;

        $formattedJatuhTempo = $angsuranDetails->map(function ($item) {
            // Replace 'your_date_column' with the actual date column name
            if (!empty($item->jatuh_tempo)) {
                $item->format_jatuh_tempo = Carbon::parse($item->jatuh_tempo)->format('d/m/Y');
            } else {
                $item->format_jatuh_tempo = null; // Handle null date columns
            }
            return $item;
        });

        if (empty($angsuranDetails)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        return [
            "data" => $angsuranDetails
        ];
    }

    public function uploadPayment(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $idForms    = $request->input("id");
        $curUser    = Auth::user();
        $fileNames = [];

        DB::beginTransaction();

        try {
            foreach ($fileData["upload_bukti_bayar"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads/kartu_angsuran', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

            // Check if the file is uploaded successfully
            $jadwal = KartuAngsuranJadwal::find($idForms);

            if ($jadwal) {
                $status = $formData['tanggal_bayar'] <= $jadwal->jatuh_tempo ? 'tepat waktu' : 'terlambat';

                KartuAngsuranJadwal::where("id", $idForms)->update([
                    'tanggal_bayar' => $formData['tanggal_bayar'],
                    'upload_bukti_bayar' => json_encode((array) $fileNames, JSON_UNESCAPED_UNICODE),
                    'status' => $status,
                ]);
            }

            // Save Log
            $saveLog = $this->saveLog('kartu_angsuran_pumk',  $formData["id_kartu_angsuran"], "Upload Bukti Angsuran : " . Carbon::parse($formData["tanggal_bayar"])->format("d/m/Y"), $curUser->id);

            DB::commit();
            return redirect()->route('pumk.kartu-angsuran.index')->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error upload file: ' . $th->getMessage());

            return redirect()->route("pumk.kartu-angsuran.index")->with('error', 'Something went wrong!');
        }

        return redirect()->route("pumk.kartu-angsuran.index");
    }

    public function download($id)
    {
        // Find data
        $search = KartuAngsuran::find($id);
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("pumk.kartu-angsuran.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->upload_file);

        if (empty($files)) return redirect()->route("pumk.kartu-angsuran.index")->with('error', 'No file can be downloaded!');

        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/uploads/kartu_angsuran/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("pumk.kartu-angsuran.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'bast' . $search->nama_file_bast . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.kartu-angsuran.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/uploads/kartu_angsuran/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('kartu-angsuran_pumk', $id, "downloaded file : " . $file, 1);

        // Create logs
        $this->auditCustomLog(KartuAngsuran::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function edit($id)
    {
        // get Details data
        $parentsData    = KartuAngsuran::find($id);
        $forms          = [];
        $details        = [];
        $jadwal         = [];

        if (empty($parentsData)) return redirect()->route("pumk.kartu-angsuran.index");

        $jadwalKartuAngsuran = $parentsData->jadwal_kartu_angsuran_details_pumk()->orderBy('jatuh_tempo', 'asc')->get();
        $angsuranSudahDibayar = $jadwalKartuAngsuran ? ($jadwalKartuAngsuran->filter(function ($item) {
            return $item->upload_bukti_bayar;
        })->count()) : 0;

        $isEditable = true;
        if($angsuranSudahDibayar > 0){
            $isEditable = false;
        }

        // Serialize forms
        $forms = [
            "id"                                    => $parentsData->id,
            "id_lembaga_penyaluran_details_pumk"    => $parentsData->id_lembaga_penyaluran_details_pumk,
            "tahun"                                 => $parentsData->tahun,
            "nama_lembaga"                          => $parentsData->lembaga_penyaluran_details->lembaga_penyaluran->nama_lembaga_penyalur,
            "jangka_waktu"                          => $parentsData->jangka_waktu_pembayaran,
            "suku_bunga"                            => $parentsData->suku_bunga,
            "persentase_jasa_admin_porsi_BUMN"      => $parentsData->persentase_jasa_admin_porsi_BUMN,
            "persentase_jasa_admin_porsi_BAV_PMVD"  => $parentsData->persentase_jasa_admin_porsi_BAV_PMVD,
            "periode_pembayaran"                    => $parentsData->angsuran,
            "grace_periode"                         => $parentsData->grace_periode,
            "jumlah_anggaran_pumk"                  => $this->formatThousand($parentsData->lembaga_penyaluran_details->jumlah_anggaran_pumk),
            "total_bayar_ke_SMI"                    => $parentsData->total_bayar_ke_SMI,
            "status"                                => $parentsData->status,
            "tanggal_mulai_angsuran"                => $parentsData->tanggal_mulai_angsuran
        ];


        foreach ($parentsData->kartu_angsuran_details_pumk as $key => $value) :
            $details[$key]["id"]                        = $value->id;
            $details[$key]["active"]                    = true;
            $details[$key]["id_kartu_angsuran"]         = $value->id_kartu_angsuran;
            $details[$key]["angsuran_ke"]               = $value->angsuran_ke;
            $details[$key]["bulan"]                     = $value->bulan;
            $details[$key]["bunga"]                     = $this->formatThousand($value->bunga);
            $details[$key]["pokok"]                     = $this->formatThousand($value->pokok);
            $details[$key]["nilai_angsuran_per_bulan"]  = $this->formatThousand($value->nilai_angsuran_per_bulan);
            $details[$key]["jasa_admin_porsi_BUMN"]     = $this->formatThousand($value->jasa_admin_porsi_BUMN);
            $details[$key]["jasa_admin_porsi_BAV_PMVD"] = $this->formatThousand($value->jasa_admin_porsi_BAV_PMVD);
            $details[$key]["total_bayar_ke_SMI"]        = $this->formatThousand($value->total_bayar_ke_SMI);
            $details[$key]["sisa_pokok"]                = $this->formatThousand($value->sisa_pokok);
        endforeach;

        foreach ($parentsData->jadwal_kartu_angsuran_details_pumk as $key => $value) :
            $jadwal[$key]["id"]                         = $value->id;
            $jadwal[$key]["active"]                     = true;
            $jadwal[$key]["id_kartu_angsuran"]          = $value->id_kartu_angsuran;
            $jadwal[$key]["angsuran_ke"]                = $value->angsuran_ke;
            $jadwal[$key]["bulan"]                      = $value->bulan;
            $jadwal[$key]["bunga"]                      = $this->formatThousand($value->bunga);
            $jadwal[$key]["pokok"]                      = $this->formatThousand($value->pokok);
            $jadwal[$key]["nilai_angsuran_per_bulan"]   = $this->formatThousand($value->nilai_angsuran_per_bulan);
            $jadwal[$key]["jasa_admin_porsi_BUMN"]      = $this->formatThousand($value->jasa_admin_porsi_BUMN);
            $jadwal[$key]["jasa_admin_porsi_BAV_PMVD"]  = $this->formatThousand($value->jasa_admin_porsi_BAV_PMVD);
            $jadwal[$key]["total_bayar_ke_SMI"]         = $this->formatThousand($value->total_bayar_ke_SMI);
            $jadwal[$key]["sisa_pokok"]                 = $this->formatThousand($value->sisa_pokok);
            $jadwal[$key]["jatuh_tempo"]                = Carbon::parse($value->jatuh_tempo)->format("Y-m-d");
        endforeach;

        // Create logs
        $this->auditCustomLog(KartuAngsuran::class, "Open Edit Tab", $id);

        return Inertia::render('PUMK/MasterData/KartuAngsuran/Edit', [
            "data"                          => $forms,
            "lembaga_penyaluran_details"    => $parentsData->lembaga_penyaluran_details,
            "details"                       => $details,
            "jadwal"                        => $jadwal,
            "id"                            => $id,
            "isEditable"                    => $isEditable,
        ]);
    }

    public function update(Request $request)
    {
        $formsData          = $request->input("form");
        $tableDetail        = $request->input("detail");
        $tableDetailsJadwal = $request->input("detailJadwal");
        $status             = $request->input("status");
        $id                 = $request->input("id");
        $curUser            = Auth::user();
        $kartuAngsuran      = KartuAngsuran::find($id);
        $saveData           = [];
        $idActJadwal        = array_column($kartuAngsuran->jadwal_kartu_angsuran_details_pumk->toArray(), "id");
        $currentIdJadwal    = [];

        // Save data forms
        $saveData = [
            // "id_lembaga_penyaluran_details_pumk"    => $formsData['lembaga_penyaluran_details_id'], // Assuming you associate details with this ID
            "suku_bunga"                            => $formsData["suku_bunga"],
            "tahun"                                 => $formsData["tahun_penyaluran"],
            "jangka_waktu_pembayaran"               => $formsData["jangka_waktu"],
            "angsuran"                              => $formsData["periode_pembayaran"],
            "persentase_jasa_admin_porsi_BUMN"      => $formsData["persentase_jasa_admin_porsi_BUMN"],
            "persentase_jasa_admin_porsi_BAV_PMVD"  => $formsData["persentase_jasa_admin_porsi_BAV_PMVD"],
            "grace_periode"                         => (int) $formsData["grace_periode"],
            "total_bayar_ke_SMI"                    => $this->parseToDecimal($formsData["nilai_pembayaran_ke_SMI"]),
            "status"                                => $status,
            "updated_by"                            => $curUser->id,
            "updated_at"                            => date("Y-m-d H:i:s"),
            "tanggal_mulai_angsuran"                => Carbon::parse($formsData['tanggal_mulai_angsuran'])->format("Y-m-d"),
        ];


        // Save rows for kartu_angsuran_pumk and kartu_angsuran_details_pumk
        $saveAngsuran = [];
        $saveAngsuranDetails = [];

        foreach ($tableDetail as $keyDetail => $detail) {

            // Save the main kartu_angsuran_pumk
            $saveAngsuran[] = [
                // "id"                            => $detail["id"],
                // "active"                        => $detail["active"],
                "angsuran_ke"                   => $detail["angsuran_ke"],
                "bulan"                         => !empty($detail["bulan"]) ? $detail["bulan"] : "",
                "bunga"                         => $this->parseToDecimal($detail["bunga"]),
                "pokok"                         => $this->parseToDecimal($detail["pokok"]),
                "nilai_angsuran_per_bulan"      => $this->parseToDecimal($detail["nilai_angsuran_per_bulan"]),
                "jasa_admin_porsi_BUMN"         => $this->parseToDecimal($detail["jasa_admin_porsi_BUMN"]),
                "jasa_admin_porsi_BAV_PMVD"     => $this->parseToDecimal($detail["jasa_admin_porsi_BAV_PMVD"]),
                "total_bayar_ke_SMI"            => $this->parseToDecimal($detail["total_bayar_ke_SMI"]),
                "sisa_pokok"                    => $this->parseToDecimal($detail["sisa_pokok"]),
                "created_by"                    => $curUser->id,
                "updated_by"                    => $curUser->id,
                "created_at"                    => date("Y-m-d H:i:s"),
                "updated_at"                    => date("Y-m-d H:i:s")
            ];
        }

        foreach ($tableDetailsJadwal as $keyJadwal => $jadwal) {
            $jatuh_tempo = (empty($jadwal['jatuh_tempo'])) ? date("Y-m-d") : Carbon::parse($jadwal['jatuh_tempo']);
            $now = Carbon::now();
            $daysDifference = $now->diffInWeekdays($jatuh_tempo);
            $status = "jatuh tempo";
            if($now->startOfDay()->lte($jatuh_tempo->startOfDay()) && $daysDifference >= 0){
                $status = "belum jatuh tempo";
            }

            // Save kartu_angsuran_details_pumk
            $currentIdJadwal[] = $jadwal["id"];
            $saveAngsuranDetails[] = [
                // "id"                            => $jadwal["id"],
                // "active"                        => $jadwal["active"],
                "angsuran_ke"                   => (int)  $jadwal['angsuran_ke'],
                "bulan"                         => !empty($jadwal['bulan']) ? $jadwal['bulan'] : "",
                "bunga"                         => $this->parseToDecimal($jadwal['bunga']),
                "pokok"                         => $this->parseToDecimal($jadwal['pokok']),
                "nilai_angsuran_per_bulan"      => $this->parseToDecimal($jadwal['nilai_angsuran_per_bulan']),
                "jasa_admin_porsi_BUMN"         => $this->parseToDecimal($jadwal['jasa_admin_porsi_BUMN']),
                "jasa_admin_porsi_BAV_PMVD"     => $this->parseToDecimal($jadwal['jasa_admin_porsi_BAV_PMVD']),
                "total_bayar_ke_SMI"            => $this->parseToDecimal($jadwal['total_bayar_ke_SMI']),
                "sisa_pokok"                    => $this->parseToDecimal($jadwal['sisa_pokok']),
                "jatuh_tempo"                   => $jatuh_tempo,
                "status"                        => $status,
                "created_by"                    => $curUser->id,
                "updated_by"                    => $curUser->id,
                "created_at"                    => date("Y-m-d H:i:s"),
                "updated_at"                    => date("Y-m-d H:i:s")
            ];

            if(!$formsData["isEditable"]){
                $listJatuhTempo[] = $jadwal['jatuh_tempo'];
                $listStatus[] = $status;
            }
        }

        // Fields to check for changes
        $requiredFields = [
            "suku_bunga"              => $formsData["suku_bunga"],
            "tanggal_mulai_angsuran"  => Carbon::parse($formsData['tanggal_mulai_angsuran'])->format("Y-m-d"),
            "jangka_waktu_pembayaran" => $formsData["jangka_waktu"],
            "angsuran"                => $formsData["periode_pembayaran"],
            "grace_periode"           => (int) $formsData["grace_periode"],
        ];

        // Check if any critical fields have changed
        // $isFieldChange = false;
        // foreach ($requiredFields as $field => $newValue) {
        //     if ($kartuAngsuran->$field != $newValue) {
        //         $isFieldChange = true;
        //         break;
        //     }
        // }

        DB::beginTransaction();

        try {
            // Save the main data
            $update = $kartuAngsuran->update($saveData);

            if($formsData["isEditable"]){
                // Delete all data in kartu angsuran detail
                $kartuAngsuran->kartu_angsuran_details_pumk()->delete();

                // Delete all data in jadwal kartu angsuran
                $kartuAngsuran->jadwal_kartu_angsuran_details_pumk()->delete();

                $idAngsuran = $kartuAngsuran->id; // Get the ID of the created record
                foreach ($saveAngsuran as &$angsuran) {
                    $angsuran['id_kartu_angsuran'] = $idAngsuran;
                }

                foreach ($saveAngsuranDetails as &$angsuran) {
                    $angsuran['id_kartu_angsuran'] = $idAngsuran;
                }

                // Insert into kartu_angsuran_pumk
                KartuAngsuranDetail::insert($saveAngsuran);

                // Insert into kartu_angsuran_details_pumk
                KartuAngsuranJadwal::insert($saveAngsuranDetails);
            } else {
                $kartuAngsuranJadwals = $kartuAngsuran->jadwal_kartu_angsuran_details_pumk;

                foreach ($kartuAngsuranJadwals as $key => $kartuAngsuranJadwal) {
                    $kartuAngsuranJadwal->update([
                        "jatuh_tempo" => $listJatuhTempo[$key],
                    ]);
                    if(in_array($kartuAngsuranJadwal->status, ['jatuh tempo', 'belum jatuh tempo'])){
                        $kartuAngsuranJadwal->update([
                            "status" => $listStatus[$key],
                        ]);
                    }
                }
            }

            // Log the action
            $saveLog = $this->saveLog('kartu_angsuran_pumk', $id, "Update record", $curUser->id);

            // Commit the transaction
            DB::commit();
            return redirect()->route("pumk.kartu-angsuran.index")->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollback();
            Log::error('Error updating Kartu Angsuran: ' . $th->getMessage());
            return redirect()->route('pumk.kartu-angsuran.index')->with('error', 'Something went wrong!');
        }
    }

    public function delete($id)
    {
        // Check Parents
        $kartuAngsuran = KartuAngsuran::find($id);

        if (empty($kartuAngsuran)) return;

        DB::beginTransaction();

        try {
            $kartuAngsuran->delete();
            $this->deleteLog("kartu_angsuran_pumk", $id);
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();

            return false;
        }
    }

    public function getHistoryLogs($id)
    {
        // $query = HistoryLogModels::where('modules', 'verifikasi_pumk')->get();
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "kartu_angsuran_pumk")->orderBy("created_at", "DESC")->get();

        // dd($query);
        return [
            'data' => $query
        ];
    }

    public function generateTabelDetailAngsuran(Request $request)
    {
        $jumlahAnggaran = (int)str_replace(".", "", $request->input("jumlah_anggaran"));
        $sukuBunga = (int)$request->input("suku_bunga");
        $persentaseJasaAdminPorsiBUMN = (int)$request->input("persentase_jasa_admin_porsi_BUMN");
        $persentaseJasaAdminPorsiBAVPMVD = (int)$request->input("persentase_jasa_admin_porsi_BAV_PMVD");
        $jangkaWaktu = (int)$request->input("jangka_waktu");
        $periodePembayaran = (int)$request->input("periode_pembayaran");
        $tanggalMulaiAngsuran = $request->input('tanggal_mulai_angsuran');
        $gracePeriod = (int)$request->input('grace_period');

        $kartuAngsuranDetail = new KartuAngsuranDetail;
        $detailKartuAngsuran = $kartuAngsuranDetail->setDetailKartuAngsuran($jumlahAnggaran, $sukuBunga/100.0, $jangkaWaktu, $tanggalMulaiAngsuran, $gracePeriod, $persentaseJasaAdminPorsiBUMN, $persentaseJasaAdminPorsiBAVPMVD);

        $kartuAngsuranJadwal = new KartuAngsuranJadwal;
        $jadwalKartuAngsuran = $kartuAngsuranJadwal->setJadwalKartuAngsuran($detailKartuAngsuran,$periodePembayaran, $tanggalMulaiAngsuran, $gracePeriod);

        $nilaiPembayaranSMI = 0;
        foreach ($jadwalKartuAngsuran as $jadwal) {
            $nilaiPembayaranSMI += (int)$jadwal['total_bayar_ke_SMI'];
        }

        return [
            "detail_kartu_angsuran" => $detailKartuAngsuran,
            "jadwal_kartu_angsuran" => $jadwalKartuAngsuran,
            "nilai_pembayaran_smi" => $nilaiPembayaranSMI,
        ];

    }


    public function pdf_preview($id)
    {
        $kartuAngsuran = new KartuAngsuran;

        // Detail Kartu Angsuran
        $kartuAngsuranLabels = $kartuAngsuran->kartuAngsuranLabels();

        $kartuAngsuranData = KartuAngsuran::query()
            ->select(
                'kartu_angsuran_pumk.*',
                DB::raw('CASE
                    WHEN kartu_angsuran_pumk.angsuran = 0 THEN \'Full Payment\'
                    WHEN kartu_angsuran_pumk.angsuran = 1 THEN \'Bulanan\'
                    WHEN kartu_angsuran_pumk.angsuran = 3 THEN \'Triwulan\'
                    WHEN kartu_angsuran_pumk.angsuran = 6 THEN \'Semester\'
                    WHEN kartu_angsuran_pumk.angsuran = 12 THEN \'Tahunan\'
                    ELSE CAST(kartu_angsuran_pumk.angsuran AS VARCHAR)
                END as pembayaran_angsuran'),
                DB::raw("CAST(kartu_angsuran_pumk.persentase_jasa_admin_porsi_BUMN AS VARCHAR) + '%' as persentase_jasa_admin_porsi_BUMN_formated"),
                DB::raw("CAST(kartu_angsuran_pumk.persentase_jasa_admin_porsi_BAV_PMVD AS VARCHAR) + '%' as persentase_jasa_admin_porsi_BAV_PMVD_formated"),
                'details.tahun_penyaluran',
                DB::raw("'Rp ' +FORMAT(details.jumlah_anggaran_pumk, '#,0.##', 'id-ID') as jumlah_anggaran_pumk"),
                'lembaga.nama_lembaga_penyalur',
                'lembaga.alamat_lembaga_penyalur',
                DB::raw("'Rp ' +FORMAT(kartu_angsuran_pumk.total_bayar_ke_SMI, '#,0.##', 'id-ID') as total_bayar_ke_SMI_formated"),
            )
            ->leftJoin('lembaga_penyaluran_details_pumk as details', 'kartu_angsuran_pumk.id_lembaga_penyaluran_details_pumk', '=', 'details.id')
            ->leftJoin('lembaga_penyaluran_pumk as lembaga', 'details.lembaga_penyaluran_pumk_id', '=', 'lembaga.id')
            ->where('kartu_angsuran_pumk.id', $id)
            ->first();

        // tabel detail angsuran
        $detailKartuAngsuranLabels = $kartuAngsuran->detailKartuAngsuranLabels();
        $detailKartuAngsuranData = DB::table('kartu_angsuran_details_pumk')
                        ->where('id_kartu_angsuran', $id)
                        ->whereNull('deleted_at')
                        ->get();

        // tabel jadwal angsuran
        $jadwalKartuAngsuranLabels = $kartuAngsuran->jadwalKartuAngsuranLabels();
        $jadwalKartuAngsuranData = KartuAngsuranJadwal::where('id_kartu_angsuran', $id)
                        ->select(["jadwal_angsuran_pumk.*"])->get();
        // dd($jadwalKartuAngsuranData);
        // $this->auditCustomLog(KartuAngsuran::class, "Download PDF", $id);

        return view('pdf.download-detail-kartu-angsuran', compact('kartuAngsuranLabels','kartuAngsuranData','detailKartuAngsuranLabels','detailKartuAngsuranData','jadwalKartuAngsuranLabels','jadwalKartuAngsuranData'));
    }
}
