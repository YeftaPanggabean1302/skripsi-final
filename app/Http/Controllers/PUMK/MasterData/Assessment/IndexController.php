<?php

namespace App\Http\Controllers\PUMK\MasterData\Assessment;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\FpkkModels;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\MemoProposal;
use App\Domain\PUMK\MasterData\Models\PKSModels;
use App\Domain\PUMK\MasterData\Models\SpmPumModels;
use App\Domain\PUMK\MasterData\Models\VerifikasiModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\RekapPenyaluran\Models\RekapPenyaluranModels;
use App\Domain\PUMK\RekapPenyaluran\Traits\RekapPenyaluranTraits;
use Illuminate\Support\Facades\File;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use ZipArchive;

class IndexController extends Controller
{
    use LogHistoryTraits;
    use NumbersFormat;
    use RekapPenyaluranTraits;

    public function index()
    {
        return Inertia::render("PUMK/MasterData/Asessment/Index");
    }

    public function list(Request $request)
    {
        $query = Assessment::query();

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_lembaga', 'like', '%' . $search . '%')
                    ->orWhere('nama_file_assessment', 'like', '%' . $search . '%')
                    ->orWhere('tahun_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere('alamat_lembaga', 'like', '%' . $search . '%')
                    ->orWhere('status', 'like', '%' . $search . '%')
                    ->orWhere("jumlah_anggaran", 'like', '$' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun_penyaluran', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function store(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $fileNames  = [];
        $curUser    = Auth::user();

        if (empty($formData) && empty($fileData)) return;

        if (!empty($fileData)):

            // foreach ($fileData["upload_file"] as $key => $value) :
            //     $fileNames[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/assessment_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/assessment_pumk';
            
            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            foreach ($fileData["upload_file"] as $key => $value) :
                $fileName       = $value->getClientOriginalName();
                $targetPath     = $uploadDir . $fileName;
                $fileNames[]    = $fileName;
            endforeach;

        endif;

        $save_data = [
            'lembaga_penyaluran_details_pumk_id'    => $formData["lembaga_penyaluran_details_id"],
            'nama_file_assessment'                  => $formData['nama_file_assessment'],
            "tanggal_assessment"                    => Carbon::parse($formData['tanggal_assessment'])->format("Y-m-d"),
            "tahun_penyaluran"                      => $formData["tahun_penyaluran"],
            "sektor_bantuan"                        => "PUMK",
            "jumlah_anggaran"                       => $this->parseToDecimal($formData["jumlah_anggaran_pumk"]),
            "jumlah_mitra_binaan"                   => $formData["jumlah_mitra_binaan"],
            "upload_file"                           => json_encode($fileNames),
            "created_by"                            => $curUser->id,
            "updated_by"                            => $curUser->id,
            "created_at"                            => date("Y-m-d H:i:s"),
            "status"                                => $status,
            "nama_lembaga"                          => $formData["nama_lembaga"],
            "alamat_lembaga"                        => $formData["alamat_lembaga_penyalur"]
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = Assessment::create($save_data);

            // Update Rekap Penyaluran
            $this->setTanggalMulai($formData["lembaga_penyaluran_details_id"], date("Y-m-d"), $curUser->name, $curUser->id);
            $this->setUpdateTerakhir($formData["lembaga_penyaluran_details_id"], date("Y-m-d"), $curUser->name, $curUser->id);
            $this->setStatusTerkini($formData["lembaga_penyaluran_details_id"], ($status == 'draft' ? "Draft Assessment" : "Assessment"), $curUser->id);
            $this->setTahapanSelanjutnya($formData["lembaga_penyaluran_details_id"], ($status == 'draft' ? "Assessment" : "Memo Penyaluran"), $curUser->id);

            // Save Log
            $saveLog = $this->saveLog('assessment_pumk', $create->id, "create new record status : " . $status, 1);

            DB::commit();

            return redirect()->route("pumk.assessment.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Assessment: ' . $th->getMessage());

            return redirect()->route("pumk.assessment.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("pumk.assessment.index");
        endif;

        // Get Detail PUMK
        $details = Assessment::where("id", $id)->first();

        if (empty($details)) :
            return redirect()->route("pumk.assessment.index");
        endif;

        $details->tanggal_assessment    = Carbon::parse($details->tanggal_assessment)->format("d-m-Y");
        $details->jumlah_anggaran       = $this->formatRupiah($details->jumlah_anggaran);
        $details->upload_file           = implode(", ", json_decode($details->upload_file));
        $details->nama_lembaga          = $details->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur;
        $details->alamat_lembaga        = $details->lembaga_penyaluran_details_pumk->lembaga_penyaluran->alamat_lembaga_penyalur;

        // Create logs
        $this->auditCustomLog(Assessment::class, "Open Detail Tab", $id);

        return Inertia::render("PUMK/MasterData/Asessment/Detail", [
            "details" => $details
        ]);
    }

    public function create()
    {
        return Inertia::render("PUMK/MasterData/Asessment/Create");
    }

    public function edit($id)
    {
        if (empty($id)) return;

        // Get Detail PUMK
        $details = Assessment::find($id);

        if (empty($details)) return;

        $details->lembaga_penyaluran_details_pumk = $details->lembaga_penyaluran_details_pumk;
        $details->lembaga_penyaluran_details_pumk->jumlah_anggaran_pumk = $this->formatThousand($details->lembaga_penyaluran_details_pumk->jumlah_anggaran_pumk);
        $details->lembaga_penyaluran = $details->lembaga_penyaluran_details_pumk->lembaga_penyaluran;

        // Create logs
        $this->auditCustomLog(Assessment::class, "Open Edit Tab", $id);

        return Inertia::render("PUMK/MasterData/Asessment/Edit", [
            "details" => $details
        ]);
    }

    public function update(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $id         = $request->input("id");
        $curUser    = Auth::user();
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        $save_data = [
            'lembaga_penyaluran_details_pumk_id'  => $formData["lembaga_penyaluran_details_id"],
            'nama_file_assessment'       => $formData['nama_file_assessment'],
            "tanggal_assessment"        => Carbon::parse($formData['tanggal_assessment'])->format("Y-m-d"),
            "tahun_penyaluran"          => $formData["tahun_penyaluran"],
            "sektor_bantuan"            => "PUMK",
            "jumlah_anggaran"           => $this->parseToDecimal($formData["jumlah_anggaran_pumk"]),
            "jumlah_mitra_binaan"       => $formData["jumlah_mitra_binaan"],
            "updated_by"                => $curUser->id,
            "updated_at"                => date("Y-m-d H:i:s"),
            "status"                    => $status,
            "nama_lembaga"              => $formData["nama_lembaga"],
            "alamat_lembaga"            => $formData["alamat_lembaga_penyalur"]
        ];

        if (!empty($fileData)):

            $uploadDir = 'public/uploads/assessment_pumk';
            
            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            foreach ($fileData["upload_file"] as $key => $value) :
                $fileName       = $value->getClientOriginalName();
                $targetPath     = $uploadDir . $fileName;
                $fileNames[]    = $fileName;
            endforeach;

            $save_data["upload_file"] = json_encode($fileNames);

        endif;

        DB::beginTransaction();

        try {
            // update data
            $update = Assessment::where('id', $id)->update($save_data);

            // Update Rekap Penyaluran
            $status_terkini = $this->getStatusTerkini($formData["lembaga_penyaluran_details_id"]);
            if (str_contains($status_terkini, 'Assessment')):
                $this->setTahapanSelanjutnya($formData["lembaga_penyaluran_details_id"], ($status == 'draft' ? "Assessment" : "Memo Penyaluran"), $curUser->id);
                $this->setStatusTerkini($formData["lembaga_penyaluran_details_id"], ($status == 'draft' ? "Draft Assessment" : "Assessment"), $curUser->id);
                $this->setUpdateTerakhir($formData["lembaga_penyaluran_details_id"], date("Y-m-d"), $curUser->name, $curUser->id);
            endif;

            $saveLog = $this->saveLog('assessment_pumk', $id, "update record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("pumk.assessment.index")->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error update Assessment: ' . $th->getMessage());

            return redirect()->route("pumk.assessment.index")->with('error', 'Something went wrong!');
        }
    }

    public function delete($id)
    {
        $checkExist = Assessment::find($id);

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {

            $checkExist->delete();
            $this->deleteLog("assessment_pumk", $id);
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error update Assessment: ' . $th->getMessage());
            return false;
        }
    }

    public function detailAssessment(Request $request)
    {

        $idAssessment = $request->input("id_assessment");

        // Get Details
        $details = Assessment::where("id", $idAssessment)->first();

        if (empty($details)) return [];

        return $details;
    }

    public function download($id)
    {
        // Find data
        $search = Assessment::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("pumk.assessment.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->upload_file);

        if (empty($files)) return redirect()->route("pumk.assessment.index")->with('error', 'No file can be downloaded!');
        // dd($files);
        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/uploads/assessment_pumk/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("pumk.assessment.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'assessment_' . $search->nama_file_assessment . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.assessment.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/uploads/assessment_pumk/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('assessment_pumk', $id, "download dokumen assessment", $curUser->id);

        // Create logs
        $this->auditCustomLog(Assessment::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function getHistoryLogs($id)
    {
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "assessment_pumk")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function getDetailsJsonByAssessment($id)
    {

        if (empty($id)) return;

        // Get Details
        $details = Assessment::find($id);

        if (empty($details));

        return [
            "id_lembaga_penyalur"   => $details->lembaga_penyaluran_details_pumk->lembaga_penyaluran->id,
            "nama_lembaga_penyalur" => $details->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur,
            "jumlah_anggaran_pumk" => $details->lembaga_penyaluran_details_pumk->jumlah_anggaran_pumk
        ];
    }

    public function getListAssessmentByYear($year)
    {
        // Get List Memo Penyaluran With Status Selesai
        $memoPenyaluranSelesai = MemoProposal::pluck('assessment_pumk_id')->toArray();

        if (empty($memoPenyaluranSelesai)) return [];

        // Get List
        // $listAssessment = Assessment::where("tahun_penyaluran", $year)->whereNotIn("id", $memoPenyaluranSelesai)->where("status", "selesai")->get(['id', 'nama_file_assessment', 'tanggal_assessment'])->toArray();
        $listAssessment = Assessment::where("tahun_penyaluran", $year)->whereNotIn("id", $memoPenyaluranSelesai)->where("status", "selesai")->get();

        if (empty($listAssessment)) return [];

        foreach ($listAssessment as $keyAssessment => $valueAssessment) :

            $returnList[] = [
                "id"                        => $valueAssessment->id,
                "nama_file_assessment"      => $valueAssessment->nama_file_assessment,
                "nama_lembaga_penyalur"     => $valueAssessment->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur,
            ];

        endforeach;

        return $returnList;
    }

    public function getListAssessmentByYearPks($year)
    {
        // List to return
        $returnList = [];

        // Get List Memo Penyaluran With Status Selesai
        $memoSelesai = MemoProposal::where("status", "selesai")->pluck('assessment_pumk_id')->toArray();

        // Get Already Selected and `selesai` status for PKS
        // $pksSelesai = PKSModels::where("status", "selesai")->pluck("assessment_pumk_id")->toArray();
        $pksSelesai = PKSModels::pluck("assessment_pumk_id")->toArray();

        // Get diffrent
        $availableAssessmentID = array_diff($memoSelesai, $pksSelesai);

        // Get List
        $listAssessment = Assessment::where("tahun_penyaluran", $year)
            ->whereIn("assessment_pumk.id", $availableAssessmentID)
            ->get();

        // Serialize list Assessment
        foreach ($listAssessment as $keyAssessment => $valueAssessment) :

            $returnList[] = [
                "id"                        => $valueAssessment->id,
                "nama_file_assessment"      => $valueAssessment->nama_file_assessment,
                "nama_lembaga_penyalur"     => $valueAssessment->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur
            ];

        endforeach;

        if (empty($returnList)) return [];

        return $returnList;
    }

    public function getListAssessmentByYearVerifikasi($year)
    {
        // List to return
        $returnList = [];

        // Get List Memo Penyaluran With Status Selesai
        $pksSelesai = PKSModels::where("status", "selesai")->pluck("assessment_pumk_id")->toArray();

        // Get Already Selected and `selesai` status for PKS
        // $verifikasiSelesai = VerifikasiModels::where("status", "selesai")->pluck("assessment_pumk_id")->toArray();
        $verifikasiSelesai = VerifikasiModels::pluck("assessment_pumk_id")->toArray();

        // Get diffrent
        $availableAssessmentID = array_diff($pksSelesai, $verifikasiSelesai);

        // Get List
        $listAssessment = Assessment::where("tahun_penyaluran", $year)
            ->whereIn("assessment_pumk.id", $availableAssessmentID)
            ->get();

        // Serialize list Assessment
        foreach ($listAssessment as $keyAssessment => $valueAssessment) :

            $returnList[] = [
                "id"                        => $valueAssessment->id,
                "nama_file_assessment"      => $valueAssessment->nama_file_assessment,
                "nama_lembaga_penyalur"     => $valueAssessment->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur,
                "nomor_pks"                 => $valueAssessment->pks->nomor_pks
            ];

        endforeach;

        if (empty($returnList)) return [];

        return $returnList;
    }

    public function getListAssessmentByYearFpkk($year)
    {
        // List to return
        $returnList = [];

        // Get List Memo Penyaluran With Status Selesai
        $verifikasiSelesai = VerifikasiModels::where("status", "selesai")->pluck("assessment_pumk_id")->toArray();

        // Get Already Selected and `selesai` status for PKS
        // $fpkkSelesai = FpkkModels::where("status", "selesai")->pluck("assessment_pumk_id")->toArray();
        $fpkkSelesai = FpkkModels::pluck("assessment_pumk_id")->toArray();

        // Get diffrent
        $availableAssessmentID = array_diff($verifikasiSelesai, $fpkkSelesai);

        // Get List
        $listAssessment = Assessment::where("tahun_penyaluran", $year)
            ->whereIn("assessment_pumk.id", $availableAssessmentID)
            ->get();

        // Serialize list Assessment
        foreach ($listAssessment as $keyAssessment => $valueAssessment) :

            $returnList[] = [
                "id"                        => $valueAssessment->id,
                "nama_file_assessment"      => $valueAssessment->nama_file_assessment,
                "nama_lembaga_penyalur"     => $valueAssessment->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur,
                "jumlah_anggaran_pumk"      => $valueAssessment->lembaga_penyaluran_details_pumk->jumlah_anggaran_pumk,
            ];

        endforeach;

        if (empty($returnList)) return [];

        return $returnList;
    }

    public function getListAssessmentByYearSpmPum($year)
    {
        // List to return
        $returnList = [];

        // Get List Memo Penyaluran With Status Selesai
        $fpkkSelesai = FpkkModels::where("status", "selesai")->pluck("assessment_pumk_id")->toArray();

        // Get Already Selected and `selesai` status for PKS
        // $spmPumSelesai = SpmPumModels::where("status", "selesai")->pluck("assessment_pumk_id")->toArray();
        $spmPumSelesai = SpmPumModels::pluck("assessment_pumk_id")->toArray();

        // Get diffrent
        $availableAssessmentID = array_diff($fpkkSelesai, $spmPumSelesai);

        // Get List
        $listAssessment = Assessment::where("tahun_penyaluran", $year)
            ->whereIn("assessment_pumk.id", $availableAssessmentID)
            ->get();

        // Serialize list Assessment
        foreach ($listAssessment as $keyAssessment => $valueAssessment) :

            $returnList[] = [
                "id"                        => $valueAssessment->id,
                "nama_file_assessment"      => $valueAssessment->nama_file_assessment,
                "nama_lembaga_penyalur"     => $valueAssessment->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur,
            ];

        endforeach;

        if (empty($returnList)) return [];

        return $returnList;
    }
}
