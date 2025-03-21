<?php

namespace App\Http\Controllers\PUMK\MasterData\MemoPenyaluran;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\MemoProposal;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\PKSModels;
use App\Domain\PUMK\RekapPenyaluran\Traits\RekapPenyaluranTraits;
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

        return Inertia::render('PUMK/MasterData/MemoProposal/Index');
    }

    public function create()
    {
        $availAssesment = [];

        $listSelectedAssessmentId = MemoProposal::pluck('assessment_pumk_id')->toArray();

        $availAssesment = Assessment::whereNotIn("id", $listSelectedAssessmentId)->where("status", "!=", "draft")->get(['id', 'nama_file_assessment']);

        return Inertia::render('PUMK/MasterData/MemoProposal/Create', [
            "detailAsessment" => $availAssesment
        ]);
    }

    public function edit($id)
    {
        // Details Memo Penyaluran
        $details = MemoProposal::where("memo_penyaluran_pumk.id", $id)
            ->select(['memo_penyaluran_pumk.*', 'assessment_pumk.id as assessment_id', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.tahun_penyaluran'])
            ->join("assessment_pumk", "assessment_pumk.id", "=", "memo_penyaluran_pumk.assessment_pumk_id")
            ->first();

        // List Avail Assessment
        $listSelectedAssessmentId = MemoProposal::pluck('assessment_pumk_id')->toArray();
        // $availAssesment = Assessment::whereNotIn("id", $listSelectedAssessmentId)->get(['id', 'nama_file_assessment']);

        // Push selected details
        $availAssesment = [
            ["id" => $details->assessment_id, "nama_file_assessment" => $details->nama_file_assessment]
        ];

        $details->nama_lembaga_penyaluran = $details->assessment?->lembaga_penyaluran_details_pumk?->lembaga_penyaluran?->nama_lembaga_penyalur ?? "-";

        // Create logs
        $this->auditCustomLog(MemoProposal::class, "Open Edit Tab", $id);

        return Inertia::render('PUMK/MasterData/MemoProposal/Edit', [
            "detailAsessment" => $availAssesment,
            "details"         => $details
        ]);
    }

    public function detail($id)
    {
        // Get Details Memo Penyalur
        $details = MemoProposal::where('memo_penyaluran_pumk.id', $id)
            ->select(['memo_penyaluran_pumk.*', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.tahun_penyaluran'])
            ->join('assessment_pumk', "assessment_pumk.id", "=", "memo_penyaluran_pumk.assessment_pumk_id")
            ->first();

        $details->tanggal_memo      = Carbon::parse($details->tanggal_memo)->format("d-m-Y");
        $details->upload_file       = implode(", ", json_decode($details->upload_file));

        // Create logs
        $this->auditCustomLog(MemoProposal::class, "Open Detail Tab", $id);

        return Inertia::render('PUMK/MasterData/MemoProposal/Detail', [
            'details' => $details
        ]);
    }

    public function list(Request $request)
    {
        $query = MemoProposal::query()
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'memo_penyaluran_pumk.assessment_pumk_id')
            ->select('memo_penyaluran_pumk.*', 'assessment_pumk.tahun_penyaluran as tahun_penyaluran', 'assessment_pumk.nama_lembaga as nama_lembaga_penyalur'); // Replace 'some_column' with actual columns you need

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input('search'))) {
            $query->where('nama_file_memo', 'like', '%' . $request->input('search') . '%')
                ->orWhere('nomor_memo', 'like', '%' . $request->input('search') . '%')
                ->orWhere('perihal', 'like', '%' . $request->input('search') . '%')
                ->orWhere('tanggal_memo', 'like', '%' . $request->input('search') . '%');
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun_penyaluran', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('memo_penyaluran_pumk.status', $request->input('status'));
        }

        // Sort by request if exist
        if($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('memo_penyaluran_pumk.updated_at', "DESC");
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
        $curUser    = Auth::user();
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        if (!empty($fileData)):

            // foreach ($fileData["upload_file"] as $key => $value) :
            //     $fileNames[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/memo_penyaluran_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/memo_penyaluran_pumk';
            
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
            "assessment_pumk_id"    => $formData["nama_file_assessment"],
            "nama_file_memo"        => $formData["nama_file_memo"],
            "nomor_memo"            => $formData["nomor_memo"],
            "perihal"               => $formData["perihal"],
            "tanggal_memo"          => $formData["tanggal_memo"],
            "upload_file"           => json_encode($fileNames),
            "status"                => $status,
            "created_by"            => $curUser->id,
            "created_at"            => date("Y-m-d H:i:s"),
            "updated_by"            => $curUser->id,
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = MemoProposal::create($save_data);

            // Update Rekap Penyaluran
            $idLembagaPenyalurDetail = $create->assessment->lembaga_penyaluran_details_pumk->id;
            $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            $this->setStatusTerkini($idLembagaPenyalurDetail, ($status == 'draft' ? "Draft Memo Penyaluran" : "Memo Penyaluran"), $curUser->id);
            $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ($status == 'draft' ? "Memo Penyaluran" : "PKS"), $curUser->id);

            // Save Log
            $saveLog = $this->saveLog('memo_penyaluran_pumk', $create->id, "create new record", $curUser->id);

            DB::commit();

            return redirect()->route('pumk.memo-penyalur.index')->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error create Memo Penyaluran: ' . $th->getMessage());

            return redirect()->route("pumk.memo-penyalur.index")->with('error', 'Something went wrong!');
        }
    }

    public function update(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $idForm     = $request->input('id');
        $status     = $request->input("status");
        $curUser    = Auth::user();
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        // Make Save data
        $save_data = [
            "assessment_pumk_id"    => $formData["nama_file_assessment"],
            "nama_file_memo"        => $formData["nama_file_memo"],
            "nomor_memo"            => $formData["nomor_memo"],
            "perihal"               => $formData["perihal"],
            "tanggal_memo"          => $formData["tanggal_memo"],
            "status"                => $status,
            "updated_by"            => $curUser->id,
            "updated_at"            => date("Y-m-d H:i:s")
        ];

        if (!empty($fileData)):

            // foreach ($fileData["upload_file"] as $key => $value) :
            //     $fileNames[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/memo_penyaluran_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/memo_penyaluran_pumk';
            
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
            // Save data
            $update = MemoProposal::where("id", $idForm)->update($save_data);

            // Update Rekap Penyaluran
            $memoPenyaluran = MemoProposal::find($idForm);
            $idLembagaPenyalurDetail = $memoPenyaluran->assessment->lembaga_penyaluran_details_pumk->id;
            $status_terkini = $this->getStatusTerkini($idLembagaPenyalurDetail);
            if(str_contains($status_terkini, 'Memo Penyaluran')):
                $this->setStatusTerkini($idLembagaPenyalurDetail, ($status == 'draft' ? "Draft Memo Penyaluran" : "Memo Penyaluran"), $curUser->id);
                $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ($status == 'draft' ? "Memo Penyaluran" : "PKS"), $curUser->id);
                $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            endif;

            // Save Log
            $saveLog = $this->saveLog('memo_penyaluran_pumk', $idForm, "Update record", $curUser->id);

            DB::commit();

            return redirect()->route('pumk.memo-penyalur.index')->with('success', 'Data updated successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error update Memo Penyaluran: ' . $th->getMessage());

            return redirect()->route("pumk.memo-penyalur.index")->with('error', 'Something went wrong!');
        }
    }

    public function delete($id)
    {
        $checkExist = MemoProposal::find($id);
        $curUser    = Auth::user();

        if (empty($checkExist)) return;

        // Check if any PKS data if exist alert to delete it from PKS first
        $checkPKS = PKSModels::where("assessment_pumk_id", $checkExist->assessment_pumk_id)->first();

        if (!empty($checkPKS)) return response()->json(["messages" => "Data sudah digunakan di PKS!"], 400);

        DB::beginTransaction();

        try {
            // Update Rekap Penyaluran
            $idLembagaPenyalurDetail = $checkExist->assessment->lembaga_penyaluran_details_pumk->id;
            $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            $this->setStatusTerkini($idLembagaPenyalurDetail, ("Assessment"), $curUser->id);
            $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ("Memo Penyaluran"), $curUser->id);

            $checkExist->delete();
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error delete Memo Penyaluran: ' . $th->getMessage());
            return false;
        }
    }

    public function download($id)
    {
        // Find data
        $search = MemoProposal::find($id);
        $curUser    = Auth::user();
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("pumk.memo-penyalur.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->upload_file);

        if (empty($files)) return redirect()->route("pumk.memo-penyalur.index")->with('error', 'No file can be downloaded!');

        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/uploads/memo_penyaluran_pumk/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("pumk.memo-penyalur.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'memo_penyaluran_' . $search->nama_file_memo . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.memo-penyalur.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/uploads/memo_penyaluran_pumk/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        // Save Log
        $saveLog = $this->saveLog('memo_penyaluran_pumk', $id, "Download file memo penyaluran", $curUser->id);

        // Create logs
        $this->auditCustomLog(MemoProposal::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function getHistoryLogs($id)
    {
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "memo_penyaluran_pumk")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }
}
