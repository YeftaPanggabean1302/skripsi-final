<?php

namespace App\Http\Controllers\PUMK\MasterData\SPM_PUM;

use App\Domain\PUMK\MasterData\Models\SpmPumModels;
use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\BastModels;
use App\Domain\PUMK\MasterData\Models\FpkkModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\RekapPenyaluran\Traits\RekapPenyaluranTraits;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use ZipArchive;

class IndexController extends Controller
{
    use LogHistoryTraits;
    use NumbersFormat;
    use RekapPenyaluranTraits;

    public function list(Request $request)
    {
        // $query = SpmPumModels::query();
        $query = SpmPumModels::query()
            ->select('spm_pum_pumk.*', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_lembaga')
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'spm_pum_pumk.assessment_pumk_id');


        // Filter by search term if provided
        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('assessment_pumk.tahun_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere('tahun_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere('nama_lembaga', 'like', '%' . $search . '%')
                    ->orWhere('spm_pum_pumk.status', 'like', '%' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun_penyaluran', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('spm_pum_pumk.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :

            if (in_array($request->input('sortColumn'), ["nama_lembaga", "tahun_penyaluran"])):
                $query->orderBy("assessment_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));
            else :
                $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
            endif;

        else :
            $query->orderBy('spm_pum_pumk.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function store(Request $request)
    {

        // dd($request->input('form'), $request->file('form'));
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $curUser    = Auth::user();
        $fileNamesInvoice = [];
        $fileNamesKwitansi = [];

        if (empty($formData) && empty($fileData)) return;

        $save_data = [
            'assessment_pumk_id'        => $formData['nama_file_assessment'],
            "status"                    => $status,
            "created_by"                => 1,
            "updated_by"                => 1,
            "created_at"                => date("Y-m-d H:i:s"),
            "updated_at"                => date("Y-m-d H:i:s")
        ];

        // Process files for `upload_file_invoice`
        if (!empty($fileData) && isset($fileData['upload_file_invoice'])) {
            // foreach ($fileData["upload_file_invoice"] as $key => $value) :
            //     $fileNamesInvoice[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/spm_pum_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/spm_pum_pumk';
            
            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            foreach ($fileData["upload_file_invoice"] as $key => $value) :
                $fileName              = $value->getClientOriginalName();
                $targetPath            = $uploadDir . $fileName;
                $fileNamesInvoice[]    = $fileName;
            endforeach;

            $save_data["upload_file_invoice"] = json_encode($fileNamesInvoice);
        }

        // Process files for `upload_file_kwitansi`
        if (!empty($fileData) && isset($fileData['upload_file_kwitansi'])) {
            // foreach ($fileData["upload_file_kwitansi"] as $key => $value) :
            //     $fileNamesKwitansi[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/spm_pum_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/spm_pum_pumk';
            
            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            foreach ($fileData["upload_file_kwitansi"] as $key => $value) :
                $fileName               = $value->getClientOriginalName();
                $targetPath             = $uploadDir . $fileName;
                $fileNamesKwitansi[]    = $fileName;
            endforeach;

            $save_data["upload_file_kwitansi"] = json_encode($fileNamesKwitansi);
        }

        DB::beginTransaction();

        try {
            // Save data
            $create = SpmPumModels::create($save_data);

            // Update Rekap Penyaluran
            $idLembagaPenyalurDetail = $create->assessment->lembaga_penyaluran_details_pumk->id;
            $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            $this->setStatusTerkini($idLembagaPenyalurDetail, ($status == 'draft' ? "Draft SPM/PUM" : "Selesai"), $curUser->id);
            $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ($status == 'draft' ? "SPM/PUM" : "-"), $curUser->id);

            // Save Log
            $saveLog = $this->saveLog('spm_pum_pumk', $create->id, "create new record status : " . $status, 1);

            DB::commit();
            return redirect()->route('pumk.spm-pum.index')->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create SPM/PUM: ' . $th->getMessage());

            return redirect()->route("pumk.spm-pum.index")->with('error', 'Something went wrong!');
        }

        return redirect()->route("pumk.spm-pum.index");
    }

    public function index()
    {
        return Inertia::render('PUMK/MasterData/SPM_PUM/Index');
    }

    public function create()
    {
        $availAssesment = [];

        // Get Assessment base on memo penyalur that has been done / status ( Selesai )
        $alreadyUsed = SpmPumModels::pluck("assessment_pumk_id")->toArray();
        $validAssessmentId = FpkkModels::where("status", "!=", "draft")->pluck("assessment_pumk_id")->toArray();

        // Merge
        $canUsedId = array_diff($validAssessmentId, $alreadyUsed);
        // $canUsedId = array_values(array_unique(array_merge($alreadyUsed, $validAssessmentId)));

        $availAssesment = Assessment::whereIn("id", $canUsedId)->get(['id', 'nama_file_assessment']);

        return Inertia::render("PUMK/MasterData/SPM_PUM/Create", [
            "detailAsessment" => $availAssesment
        ]);
    }

    public function getAssessment()
    {
        return DB::table('assessment_pumk')
            ->select('assessment_pumk.id', 'assessment_pumk.nama_file_assessment')
            ->where('assessment_pumk.status', '=', 'selesai')
            ->whereNotIn('assessment_pumk.id', function ($query) {
                $query->select('assessment_pumk_id')
                    ->from('spm_pum_pumk');
            })
            ->get();
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("pumk.spm-pum.index");
        endif;

        // Get Detail PUMK
        $details = SPMPUMModels::query()
            ->select('spm_pum_pumk.*', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_lembaga', 'assessment_pumk.nama_file_assessment')
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'spm_pum_pumk.assessment_pumk_id')
            ->where('spm_pum_pumk.id', $id)
            ->first();

        if (empty($details)) :
            return redirect()->route("pumk.spm-pum.index");
        endif;

        $details->upload_file_invoice   = $details->upload_file_invoice ? implode(", ", json_decode($details->upload_file_invoice)) : "";
        $details->upload_file_kwitansi  = $details->upload_file_kwitansi ? implode(", ", json_decode($details->upload_file_kwitansi)) : "";

        return Inertia::render("PUMK/MasterData/SPM_PUM/Detail", [
            "details" => $details
        ]);
    }

    public function edit($id)
    {
        // Details Memo Penyaluran
        $details = SpmPumModels::where("spm_pum_pumk.id", $id)
            ->select(['spm_pum_pumk.*', 'assessment_pumk.id as assessment_id', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_lembaga as nama_lembaga_penyalur'])
            ->join("assessment_pumk", "assessment_pumk.id", "=", "spm_pum_pumk.assessment_pumk_id")
            ->first();

        // List Avail Assessment
        $listSelectedAssessmentId = SpmPumModels::pluck('assessment_pumk_id')->toArray();
        // $availAssesment = Assessment::whereNotIn("id", $listSelectedAssessmentId)->get(['id', 'nama_file_assessment']);

        // Push selected details
        $availAssesment = [
            ["id" => $details->assessment_id, "nama_file_assessment" => $details->nama_file_assessment]
        ];

        // Create logs
        $this->auditCustomLog(SpmPumModels::class, "Open Edit Tab", $id);

        return Inertia::render("PUMK/MasterData/SPM_PUM/Edit", [
            "details" => $details,
            "detailAsessment"    => $availAssesment
        ]);
    }

    public function update(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $id         = $request->input("id");
        $curUser    = Auth::user();
        $fileNamesInvoice = [];
        $fileNamesKwitansi = [];

        if (empty($formData) && empty($fileData)) return;

        $save_data = [
            'assessment_pumk_id'        => $formData['nama_file_assessment'],
            "status"                    => $status,
            "updated_by"                => 1,
            "updated_at"                => date("Y-m-d H:i:s")
        ];

        // Process files for `upload_file_invoice`
        if (!empty($fileData) && isset($fileData['upload_file_invoice'])) {
            // foreach ($fileData["upload_file_invoice"] as $key => $value) :
            //     $fileNamesInvoice[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/spm_pum_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/spm_pum_pumk';
            
            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            foreach ($fileData["upload_file_invoice"] as $key => $value) :
                $fileName               = $value->getClientOriginalName();
                $targetPath             = $uploadDir . $fileName;
                $fileNamesInvoice[]     = $fileName;
            endforeach;

            $save_data["upload_file_invoice"] = json_encode($fileNamesInvoice);
        }

        // Process files for `upload_file_kwitansi`
        if (!empty($fileData) && isset($fileData['upload_file_kwitansi'])) {
            // foreach ($fileData["upload_file_kwitansi"] as $key => $value) :
            //     $fileNamesKwitansi[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/spm_pum_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/spm_pum_pumk';
            
            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            foreach ($fileData["upload_file_kwitansi"] as $key => $value) :
                $fileName       = $value->getClientOriginalName();
                $targetPath     = $uploadDir . $fileName;
                $fileNames[]    = $fileName;
            endforeach;

            $save_data["upload_file_kwitansi"] = json_encode($fileNamesKwitansi);
        }

        DB::beginTransaction();

        try {
            // update data
            $update = SPMPUMModels::where('id', $id)->update($save_data);

            // Update Rekap Penyaluran
            $spmpum = SpmPumModels::find($id);
            $idLembagaPenyalurDetail = $spmpum->assessment->lembaga_penyaluran_details_pumk->id;
            $status_terkini = $this->getStatusTerkini($idLembagaPenyalurDetail);
            if(str_contains($status_terkini, 'SPM/PUM') || str_contains($status_terkini, 'Selesai')):
                $this->setStatusTerkini($idLembagaPenyalurDetail, ($status == 'draft' ? "Draft SPM/PUM" : "Selesai"), $curUser->id);
                $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ($status == 'draft' ? "SPM/PUM" : "-"), $curUser->id);
                $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            endif;

            $saveLog = $this->saveLog('spm_pum_pumk', $id, "update record status : " . $status, 1);

            DB::commit();
            return redirect()->route('pumk.spm-pum.index')->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {

            DB::rollBack();
            Log::error('Error update SPM/PUM: ' . $th->getMessage());

            return redirect()->route("pumk.spm-pum.index")->with('error', 'Something went wrong!');
        }

        return redirect()->route("pumk.spm-pum.index");
    }

    public function delete($id)
    {
        $checkExist = SPMPUMModels::where("id", $id)->first();
        $curUser    = Auth::user();

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {
            // Update Rekap Penyaluran
            $idLembagaPenyalurDetail = $checkExist->assessment->lembaga_penyaluran_details_pumk->id;
            $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            $this->setStatusTerkini($idLembagaPenyalurDetail, ("FPKK"), $curUser->id);
            $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ("SPM/PUM"), $curUser->id);

            SPMPUMModels::where("id", $id)->delete();
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error delete SPM/PUM: ' . $th->getMessage());
            return false;
        }
    }

    public function detailAssessment()
    {
        $query = Assessment::all();

        return [
            'data' => $query
        ];
    }

    public function getHistoryLogs($id)
    {
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "spm_pum_pumk")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function download($id)
    {
        // Find data
        $search = SpmPumModels::find($id);
        $fileNotExist = [];

        if (empty($search)) {
            return redirect()->route("pumk.spm-pum.index")->with('error', 'Data not found!');
        }

        // Check if files exist in upload_file_kwitansi and upload_file_invoice
        $kwitansiFiles = json_decode($search->upload_file_kwitansi);
        $invoiceFiles = json_decode($search->upload_file_invoice);

        if (empty($kwitansiFiles) && empty($invoiceFiles)) {
            return redirect()->route("pumk.spm-pum.index")->with('error', 'No file can be downloaded!');
        }

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'spm_pum_' . date("Ymd") . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.spm-pum.index")->with('error', 'Failed to create zip file!');
        }

        // Helper function to add files to zip if they exist
        $addFilesToZip = function ($files) use ($zip, &$fileNotExist) {
            foreach ($files as $file) {
                $fullPath = public_path('storage/uploads/spm_pum_pumk/' . $file);
                if (File::exists($fullPath)) {
                    $zip->addFile($fullPath, basename($fullPath));
                } else {
                    $fileNotExist[] = $file;
                }
            }
        };

        // Add kwitansi and invoice files to zip
        if (!empty($kwitansiFiles)) {
            $addFilesToZip($kwitansiFiles);
        }
        if (!empty($invoiceFiles)) {
            $addFilesToZip($invoiceFiles);
        }

        // Close the zip file
        $zip->close();

        // If no files were added, delete the zip and return an error
        if (count($fileNotExist) === (count($kwitansiFiles) + count($invoiceFiles))) {
            unlink($zipFilePath);
            return redirect()->route("pumk.spm-pum.index")->with('error', 'No file can be downloaded!');
        }

        $saveLog = $this->saveLog('spm_pum_pumk', $id, "file downloaded", 1);

        // Create logs
        $this->auditCustomLog(SpmPumModels::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }
}
