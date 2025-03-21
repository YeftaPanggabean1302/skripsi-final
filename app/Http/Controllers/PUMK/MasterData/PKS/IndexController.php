<?php

namespace App\Http\Controllers\PUMK\MasterData\PKS;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\MemoProposal;
use App\Domain\PUMK\MasterData\Models\PKSModels;
use App\Domain\PUMK\MasterData\Models\VerifikasiModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\RekapPenyaluran\Traits\RekapPenyaluranTraits;
use App\Domain\Transaction\Models\Pks;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use ZipArchive;
use Illuminate\Support\Facades\File;

class IndexController extends Controller
{
    use LogHistoryTraits;
    use RekapPenyaluranTraits;

    public function Index()
    {
        return Inertia::render('PUMK/MasterData/PKS/Index');
    }

    public function create()
    {
        $availAssesment = [];

        // Get Assessment base on memo penyalur that has been done / status ( Selesai )
        $alreadyUsed = PKSModels::pluck("assessment_pumk_id")->toArray();
        $validAssessmentId = MemoProposal::whereNotIn("assessment_pumk_id", $alreadyUsed)->where("status", "!=", "draft")->pluck("assessment_pumk_id")->toArray();

        // Merge
        $canUsedId = $validAssessmentId;

        $availAssesment = Assessment::whereIn("id", $canUsedId)->get(['id', 'nama_file_assessment']);

        return Inertia::render('PUMK/MasterData/PKS/Create', [
            "detailAsessment" => $availAssesment
        ]);
    }

    public function store(Request $request)
    {

        $formData               = $request->input('form');
        $fileData               = $request->file('form');
        $status                 = $request->input("status");
        $curUser                = Auth::user();
        $fileNames_legal_review = [];
        $fileNames_file_pks     = [];

        if (empty($formData) && empty($fileData)) return;

        $save_data = [
            "assessment_pumk_id"            => $formData["nama_file_assessment"],
            "nama_file_pks"                 => $formData["nama_file_pks"],
            "nomor_pks"                     => $formData["nomor_pks"],
            "nama_pks"                      => $formData["nama_pks"],
            "tanggal_pks"                   => $formData["tanggal_pks"],
            "nomor_pks_pihak_kedua"         => $formData["nomor_pihak_kedua"],
            "status"                        => $status,
            "created_by"                    => $curUser->id,
            "created_at"                    => date("Y-m-d H:i:s"),
            "updated_by"                    => $curUser->id,
        ];

        if (!empty($fileData["upload_file_legal_review"])):

            // foreach ($fileData["upload_file_legal_review"] as $key => $value) :
            //     $fileNames_legal_review[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/pks_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/pks_pumk';
            
            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            foreach ($fileData["upload_file_legal_review"] as $key => $value) :
                $fileName       = $value->getClientOriginalName();
                $targetPath     = $uploadDir . $fileName;
                $fileNames[]    = $fileName;
            endforeach;

            $save_data["upload_file_legal_review"] = json_encode($fileNames_legal_review);

        endif;

        if (!empty($fileData["upload_file_pks"])):

            // foreach ($fileData["upload_file_pks"] as $key => $value) :
            //     $fileNames_file_pks[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/pks_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/pks_pumk';
            
            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            foreach ($fileData["upload_file_pks"] as $key => $value) :
                $fileName       = $value->getClientOriginalName();
                $targetPath     = $uploadDir . $fileName;
                $fileNames[]    = $fileName;
            endforeach;

            $save_data["upload_file_pks"] = json_encode($fileNames_file_pks);
        endif;

        DB::beginTransaction();

        try {
            // Save data
            $create = PKSModels::create($save_data);

            // Update Rekap Penyaluran
            $idLembagaPenyalurDetail = $create->assessment->lembaga_penyaluran_details_pumk->id;
            $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            $this->setStatusTerkini($idLembagaPenyalurDetail, ($status == 'draft' ? "Draft PKS" : "PKS"), $curUser->id);
            $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ($status == 'draft' ? "PKS" : "Verifikasi"), $curUser->id);

            // Save Log
            $saveLog = $this->saveLog('perjanjian_kerjasama_pumk', $create->id, "create new record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("pumk.pks.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create PUMK: ' . $th->getMessage());

            return redirect()->route("pumk.pks.index")->with('error', 'Something went wrong!');
        }
    }

    public function list(Request $request)
    {
        $query = PKSModels::query()
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'perjanjian_kerjasama_pumk.assessment_pumk_id')
            ->select('perjanjian_kerjasama_pumk.*', 'assessment_pumk.tahun_penyaluran as tahun_penyaluran', 'assessment_pumk.nama_lembaga as nama_lembaga_penyalur'); // Replace 'some_column' with actual columns you need

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $query->where('nama_file_pks', 'like', '%' . $request->input('search') . '%')
                ->orWhere('tahun_penyaluran', 'like', '%' . $request->input('search') . '%')
                ->orWhere('nomor_pks', 'like', '%' . $request->input('search') . '%')
                ->orWhere('tanggal_pks', 'like', '%' . $request->input('search') . '%')
                ->orWhere('perjanjian_kerjasama_pumk.status', 'like', '%' . $request->input('search') . '%');
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun_penyaluran', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('perjanjian_kerjasama_pumk.status', $request->input('status'));
        }

        // Sort by request if exist
        if($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('perjanjian_kerjasama_pumk.id', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function detail($id)
    {

        // Get Details
        $details = PKSModels::find($id);

        $details->upload_file_pks           = (!empty($details->upload_file_pks)) ? implode(", ", json_decode($details->upload_file_pks))  : "";
        $details->upload_file_legal_review  = (!empty($details->upload_file_legal_review)) ? implode(", ", json_decode($details->upload_file_legal_review)) : "";
        // $details->tanggal_pks               = Carbon::parse($details->tanggal_pks)->format("d-m-Y");
        $details->nama_lembaga_penyalur     = $details->assessment->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur;

        return Inertia::render('PUMK/MasterData/PKS/Detail', [
            'details'       => $details,
            'assessment'    => $details->assessment
        ]);
    }

    public function delete($id)
    {
        $checkExist = PKSModels::find($id);
        $curUser    = Auth::user();

        if (empty($checkExist)) return;

        DB::beginTransaction();

        $checkVerifikasi = VerifikasiModels::where("assessment_pumk_id", $checkExist->assessment_pumk_id)->first();

        if (!empty($checkVerifikasi)) return response()->json(["messages" => "Data sudah digunakan di Verifikasi!"], 400);

        try {
            // Update Rekap Penyaluran
            $idLembagaPenyalurDetail = $checkExist->assessment->lembaga_penyaluran_details_pumk->id;
            $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            $this->setStatusTerkini($idLembagaPenyalurDetail, ("Memo Penyaluran"), $curUser->id);
            $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ("PKS"), $curUser->id);

            $checkExist->delete();
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error delete Memo Penyaluran: ' . $th->getMessage());
            return false;
            //throw $th;
        }
    }

    public function edit($id)
    {
        // Details Memo Penyaluran
        $details = PKSModels::where("perjanjian_kerjasama_pumk.id", $id)
            ->select(['perjanjian_kerjasama_pumk.*', 'assessment_pumk.id as assessment_id', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.tahun_penyaluran'])
            ->join("assessment_pumk", "assessment_pumk.id", "=", "perjanjian_kerjasama_pumk.assessment_pumk_id")
            ->first();

        // List Avail Assessment
        $listSelectedAssessmentId = PKSModels::pluck('assessment_pumk_id')->toArray();

        // Details refactored
        $details->nama_lembaga_penyalur = $details->assessment->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur;

        // Push selected details
        $availAssesment[] = ["id" => $details->assessment_id, "nama_file_assessment" => $details->nama_file_assessment, "nama_lembaga_penyalur" =>  $details->nama_lembaga_penyalur];

        // Create logs
        $this->auditCustomLog(PKSModels::class, "Open Edit Tab", $id);

        return Inertia::render('PUMK/MasterData/PKS/Edit', [
            "details"               => $details,
            "detailAsessment"       => $availAssesment
        ]);
    }

    public function update(Request $request)
    {
        $formData               = $request->input('form');
        $fileData               = $request->file('form');
        $id                     = $request->input("id");
        $status                 = $request->input("status");
        $curUser                = Auth::user();
        $fileNames_legal_review = [];
        $fileNames_file_pks     = [];

        if (empty($formData) && empty($fileData)) return;

        $save_data = [
            "assessment_pumk_id"            => $formData["nama_file_assessment"],
            "nama_file_pks"                 => $formData["nama_file_pks"],
            "nomor_pks"                     => $formData["nomor_pks"],
            "nama_pks"                      => $formData["nama_pks"],
            "tanggal_pks"                   => $formData["tanggal_pks"],
            "nomor_pks_pihak_kedua"         => $formData["nomor_pks_pihak_kedua"],
            "status"                        => $status,
            "created_by"                    => $curUser->id,
            "created_at"                    => date("Y-m-d H:i:s"),
            "updated_by"                    => $curUser->id,
        ];

        if (!empty($fileData["upload_file_legal_review"])):

            // foreach ($fileData["upload_file_legal_review"] as $key => $value) :
            //     $fileNames_legal_review[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/pks_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/pks_pumk';
            
            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            foreach ($fileData["upload_file_legal_review"] as $key => $value) :
                $fileName       = $value->getClientOriginalName();
                $targetPath     = $uploadDir . $fileName;
                $fileNames[]    = $fileName;
            endforeach;

            $save_data["upload_file_legal_review"] = json_encode($fileNames_legal_review);

        endif;

        if (!empty($fileData["upload_file_pks"])):

            // foreach ($fileData["upload_file_pks"] as $key => $value) :
            //     $fileNames_file_pks[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/pks_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/pks_pumk';
            
            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            foreach ($fileData["upload_file_pks"] as $key => $value) :
                $fileName       = $value->getClientOriginalName();
                $targetPath     = $uploadDir . $fileName;
                $fileNames[]    = $fileName;
            endforeach;

            $save_data["upload_file_pks"] = json_encode($fileNames_file_pks);

        endif;

        DB::beginTransaction();

        try {
            // Save data
            $create = PKSModels::where("id", $id)->update($save_data);

            // Update Rekap Penyaluran
            $pks = PKSModels::find($id);
            $idLembagaPenyalurDetail = $pks->assessment->lembaga_penyaluran_details_pumk->id;
            $status_terkini = $this->getStatusTerkini($idLembagaPenyalurDetail);
            if (str_contains($status_terkini, 'PKS')):
                $this->setStatusTerkini($idLembagaPenyalurDetail, ($status == 'draft' ? "Draft PKS" : "PKS"), $curUser->id);
                $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ($status == 'draft' ? "PKS" : "Verifikasi"), $curUser->id);
                $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            endif;

            // Save Log
            $saveLog = $this->saveLog('perjanjian_kerjasama_pumk', $id, "update record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("pumk.pks.index")->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error update PUMK: ' . $th->getMessage());

            return redirect()->route("pumk.pks.index")->with('error', 'Something went wrong!');
        }
    }

    public function download($id)
    {
        // Find data
        $search         = PKSModels::find($id);
        $curUser        = Auth::user();
        $fileNotExist   = [];

        if (empty($search)) return redirect()->route("pumk.pks.index")->with('error', 'Data not found!');

        // Check if file exist
        // Merge files
        $files = array_unique(array_merge(json_decode($search->upload_file_pks), json_decode($search->upload_file_legal_review)));

        if (empty($files)) return redirect()->route("pumk.pks.index")->with('error', 'No file can be downloaded!');

        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/uploads/pks_pumk/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("pumk.pks.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'pks_' . $search->nama_pks . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.pks.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/uploads/pks_pumk/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        // Save Log
        $saveLog = $this->saveLog('perjanjian_kerjasama_pumk', $id, "Download Record PKS", $curUser->id);

        // Create logs
        $this->auditCustomLog(PKSModels::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function getHistoryLogs($id)
    {
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "perjanjian_kerjasama_pumk")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function getPksDetailsByAssessmentId($id)
    {

        if (empty($id)) return;

        $result = PKSModels::where("assessment_pumk_id", $id)->first();

        return $result;
    }
}
