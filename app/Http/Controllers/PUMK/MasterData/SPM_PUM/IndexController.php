<?php

namespace App\Http\Controllers\PUMK\MasterData\SPM_PUM;
use App\Domain\PUMK\MasterData\Models\SpmPumModels;
use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\BastModels;
use App\Domain\PUMK\MasterData\Models\FpkkModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\Request;
use Inertia\Inertia;
use ZipArchive;

class IndexController extends Controller
{
    use LogHistoryTraits;
    use NumbersFormat;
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

        $data = $query->orderBy('id', "DESC")->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function store(Request $request) {

        // dd($request->input('form'), $request->file('form'));
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $fileNamesInvoice = [];
        $fileNamesKwitansi = [];
        
        if (empty($formData) && empty($fileData)) return;

        // Process files for `upload_file_invoice`
        if (!empty($fileData) && isset($fileData['upload_file_invoice'])) {
            // foreach ($fileData['upload_file_invoice'] as $file) {
            //     if ($file) {
            //         $fileNamesInvoice[] = $file->getClientOriginalName();
            //         $path = $file->storeAs('uploads/invoices', $file->getClientOriginalName(), 'public');
            //     }
            // }
            foreach ($fileData["upload_file_invoice"] as $key => $value) :
                $fileNamesInvoice[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

            $save_data["upload_file_invoice"] = json_encode($fileNamesInvoice);
        }
        
        // Process files for `upload_file_kwitansi`
        if (!empty($fileData) && isset($fileData['upload_file_kwitansi'])) {
            // foreach ($fileData['upload_file_kwitansi'] as $file) {
            //     if ($file) {
            //         $fileNamesKwitansi[] = $file->getClientOriginalName();
            //         $path = $file->storeAs('uploads/kwitansi', $file->getClientOriginalName(), 'public');
            //     }
            // }
            foreach ($fileData["upload_file_kwitansi"] as $key => $value) :
                $fileNamesKwitansi[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

            $save_data["upload_file_kwitansi"] = json_encode($fileNamesKwitansi);
        }
        
        // Verify if file arrays are populated
        if ($status === 'selesai') {
            # code...
            if (empty($fileNamesKwitansi)) {
                dd("File arrays are empty.");
            }
        }

        $save_data = [
            'assessment_pumk_id'        => $formData['file_assessment'],
            // 'upload_file_invoice'       => json_encode($fileNamesInvoice),
            // 'upload_file_kwitansi'      => json_encode($fileNamesKwitansi),
            "status"                    => $status,
            "created_by"                => 1,
            "updated_by"                => 1,
            "created_at"                => date("Y-m-d H:i:s"),
            // "updated_at"                => date("Y-m-d H:i:s")
        ];

        // DB::beginTransaction();

        try {
            // Save data
            $create = SpmPumModels::create($save_data);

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

    public function index() {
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

    public function getAssessment() {
        return DB::table('assessment_pumk')
        ->select('assessment_pumk.id', 'assessment_pumk.nama_file_assessment')
        ->where('assessment_pumk.status', '=', 'selesai')
        ->whereNotIn('assessment_pumk.id', function($query) {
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
        // $details = SPMPUMModels::where("id", $id)->first();
        $details = SPMPUMModels::query()
        ->select('spm_pum_pumk.*', 'assessment_pumk.tahun_penyaluran','assessment_pumk.nama_lembaga', 'assessment_pumk.nama_file_assessment')
        ->join('assessment_pumk', 'assessment_pumk.id', '=', 'spm_pum_pumk.assessment_pumk_id')
        ->where('spm_pum_pumk.id', $id)
        ->first();

        if (empty($details)) :
            return redirect()->route("pumk.spm-pum.index");
        endif;

        return Inertia::render("PUMK/MasterData/SPM_PUM/Detail", [
            "details" => $details
        ]);
    }

    public function edit($id)
    {
        // if (empty($id)) return;

        // // Get Detail PUMK
        // // $details = SPMPUMModels::where("id", $id)->first();
        // $details = SPMPUMModels::query()
        // ->select('spm_pum_pumk.*', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.nama_lembaga')
        // ->join('assessment_pumk', 'assessment_pumk.id', '=', 'spm_pum_pumk.assessment_pumk_id')
        // ->where('spm_pum_pumk.id', $id)
        // ->first();

        // if (empty($details)) return;

        // Details Memo Penyaluran
        $details = SpmPumModels::where("spm_pum_pumk.id", $id)
            ->select(['spm_pum_pumk.*', 'assessment_pumk.id as assessment_id', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_lembaga'])
            ->join("assessment_pumk", "assessment_pumk.id", "=", "spm_pum_pumk.assessment_pumk_id")
            ->first();

        // List Avail Assessment
        $listSelectedAssessmentId = SpmPumModels::pluck('assessment_pumk_id')->toArray();
        // $availAssesment = Assessment::whereNotIn("id", $listSelectedAssessmentId)->get(['id', 'nama_file_assessment']);

        // Push selected details
        $availAssesment = [
            ["id" => $details->assessment_id, "nama_file_assessment" => $details->nama_file_assessment]
        ];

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
        $fileNamesInvoice = [];
        $fileNamesKwitansi = [];
        
        // if (empty($formData) && empty($fileData)) return;

        // dd( $status  );
        // Process files for `upload_file_invoice`
        // if (!empty($fileData) && isset($fileData['upload_file_invoice'])) {
        //     foreach ($fileData['upload_file_invoice'] as $file) {
        //         if ($file) {
        //             $fileNamesInvoice[] = $file->getClientOriginalName();
        //             $path = $file->storeAs('uploads/invoices', $file->getClientOriginalName(), 'public');
        //         }
        //     }
        // }
        
        // // Process files for `upload_file_kwitansi`
        // if (!empty($fileData) && isset($fileData['upload_file_kwitansi'])) {
        //     foreach ($fileData['upload_file_kwitansi'] as $file) {
        //         if ($file) {
        //             $fileNamesKwitansi[] = $file->getClientOriginalName();
        //             $path = $file->storeAs('uploads/kwitansi', $file->getClientOriginalName(), 'public');
        //         }
        //     }
        // }
        if (empty($formData) && empty($fileData)) return;

        // Process files for `upload_file_invoice`
        if (!empty($fileData) && isset($fileData['upload_file_invoice'])) {
            // foreach ($fileData['upload_file_invoice'] as $file) {
            //     if ($file) {
            //         $fileNamesInvoice[] = $file->getClientOriginalName();
            //         $path = $file->storeAs('uploads/invoices', $file->getClientOriginalName(), 'public');
            //     }
            // }
            foreach ($fileData["upload_file_invoice"] as $key => $value) :
                $fileNamesInvoice[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;
            $save_data["upload_file_invoice"] = json_encode($fileNamesInvoice);
        }
        
        // Process files for `upload_file_kwitansi`
        if (!empty($fileData) && isset($fileData['upload_file_kwitansi'])) {
            // foreach ($fileData['upload_file_kwitansi'] as $file) {
            //     if ($file) {
            //         $fileNamesKwitansi[] = $file->getClientOriginalName();
            //         $path = $file->storeAs('uploads/kwitansi', $file->getClientOriginalName(), 'public');
            //     }
            // }
            foreach ($fileData["upload_file_kwitansi"] as $key => $value) :
                $fileNamesKwitansi[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

            $save_data["upload_file_kwitansi"] = json_encode($fileNamesKwitansi);
        }
        
        // Verify if file arrays are populated
        if ($status === 'selesai') {
            # code...
            if (empty($fileNamesKwitansi)) {
                dd("File arrays are empty.");
            }
        }

        // Verify if file arrays are populated
        // if ($status === 'selesai') {
        //     if (empty($fileNamesKwitansi)) {
        //         // dd("File arrays arse empty.");
        //     }
        // }

        // if (!empty($fileData)):

        //     foreach ($fileData["upload_file_invoice"] as $key => $value) :
        //         $fileNames[] = $value->getClientOriginalName();
        //         $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
        //     endforeach;

        //     $save_data["upload_file_invoice"] = json_encode($fileNames);

        //     foreach ($fileData["upload_file_kwitansi"] as $key => $value) :
        //         $fileNames[] = $value->getClientOriginalName();
        //         $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
        //     endforeach;

        //     $save_data["upload_file_kwitansi"] = json_encode($fileNames);
        // endif;

        $save_data = [
            'assessment_pumk_id'        => $formData['nama_file_assessment'],
            // 'nama_file_fpkk'            => $formData['nama_file_fpkk'],
            // "nomor_fpkk"                => $formData["nomor_fpkk"],
            // "nama_kegiatan"             => $formData["nama_kegiatan"],
            // "jumlah_anggaran"           => $this->parseToDecimal($formData["jumlah_anggaran_pumk"]),
            // "tanggal_fpkk"              => Carbon::parse($formData['tanggal_fpkk'])->format("Y-m-d"),
            // "estimasi_biaya"            => $this->parseToDecimal($formData["estimasi_biaya"]),
            // "waktu_pelaksanaan"         => Carbon::parse($formData['waktu_pelaksanaan'])->format("Y-m-d"),
            // "upload_file_invoice"       => json_encode($fileNamesInvoice),
            // "upload_file_kwitansi"      => json_encode($fileNamesKwitansi),
            "status"                    => $status,
            "updated_by"                => 1,            
            "updated_at"                => date("Y-m-d H:i:s")
        ];

        DB::beginTransaction();

        try {
            // update data
            $update = SPMPUMModels::where('id', $id)->update($save_data);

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

        if (empty($checkExist)) return;

        DB::beginTransaction();

        $checkBAST = BastModels::where("assessment_pumk_id", $checkExist->assessment_pumk_id)->first();

        if(!empty($checkBAST)) return response()->json(["messages" => "Must delete from BAST : " . $checkBAST->nama_file_bast . " first!"], 400);

        try {
            SPMPUMModels::where("id", $id)->delete();
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error delete SPM/PUM: ' . $th->getMessage());
            return false;
        }
    }

    public function detailAssessment() {
        $query = Assessment::all();

        return [
            'data' => $query
        ];  
    }

    public function getHistoryLogs($id)
    {
        // dd($id);
        // $query = HistoryLogModels::where('modules', 'spm_pum_pumk')->get();
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "spm_pum_pumk")->orderBy("created_at", "DESC")->get();
        
        return [
            'data' => $query
        ];  
    }

    // public function download($id)
    // {

    //     // Find data
    //     $search = SpmPumModels::find($id);
    //     $fileNotExist = [];

    //     if (empty($search)) return redirect()->route("pumk.spm-pum.index")->with('error', 'Data not found!');

    //     // Check if file exist
    //     $files = json_decode($search->upload_file_kwitansi);

    //     if (empty($files)) return redirect()->route("pumk.spm-pum.index")->with('error', 'No file can be downloaded!');

    //     foreach ($files as $key => $file) :

    //         // Check if exist files
    //         // $fullPath = storage_path('app/public/uploads/' . $file);
    //         $fullPath = public_path('storage/uploads/' . $file);

    //         if (!File::exists($fullPath)) :
    //             $fileNotExist[] = $file;
    //         endif;

    //     endforeach;

    //     if (count($fileNotExist) === count($files)) return redirect()->route("pumk.spm-pum.index")->with('error', 'No file can be downloaded!');

    //     // Create a new zip file
    //     $zip = new ZipArchive();
    //     $zipFileName = 'spm_pum'.$search->nama_file_spm_pum.'.zip';
    //     $zipFilePath = storage_path('app/public/' . $zipFileName);

    //     if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
    //         return redirect()->route("pumk.spm-pum.index")->with('error', 'Failed to create zip file!');
    //     }

    //     // Add files to the zip archive
    //     foreach ($files as $file) {
    //         // Get the full path to the file in public/storage/uploads
    //         $fullPath = storage_path('app/public/uploads/' . $file);
    //         // $fullPath = public_path('storage/uploads/' . $file);

    //         // Add file to the zip with its base name (without the full path)
    //         $zip->addFile($fullPath, basename($fullPath));
    //     }

    //     // Close the zip file
    //     $zip->close();

    //     // Return the zip file as a download response
    //     return response()->download($zipFilePath)->deleteFileAfterSend(true);
    // }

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
        $zipFileName = 'spm_pum_' . $search->nama_file_spm_pum . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.spm-pum.index")->with('error', 'Failed to create zip file!');
        }

        // Helper function to add files to zip if they exist
        $addFilesToZip = function ($files) use ($zip, &$fileNotExist) {
            foreach ($files as $file) {
                $fullPath = public_path('storage/uploads/' . $file);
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
        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

}
