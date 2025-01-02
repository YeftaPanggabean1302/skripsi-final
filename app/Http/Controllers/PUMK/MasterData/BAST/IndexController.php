<?php

namespace App\Http\Controllers\PUMK\MasterData\BAST;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\MasterData\Models\BastModels;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\SpmPumModels;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use ZipArchive;

class IndexController extends Controller
{
    use LogHistoryTraits;
    use NumbersFormat;
    public function list(Request $request)
    {
        // $query = BastModels::query();
        $query = BastModels::query()
            ->select('bast_pumk.*', 'assessment_pumk.tahun_penyaluran')
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'bast_pumk.assessment_pumk_id');

        // Filter by search term if provided
        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_file_bast', 'like', '%' . $search . '%')
                    ->orWhere('tahun_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere('tanggal_bast', 'like', '%' . $search . '%')
                    ->orWhere('bast_pumk.status', 'like', '%' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun_penyaluran', $request->input('year'));
        }

        $data = $query->orderBy('id', "DESC")->paginate($request->get('per_page', 10));

        // dd($data);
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
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        $save_data = [
            'assessment_pumk_id'        => $formData['file_assessment'],
            'nama_file_bast'            => $formData['nama_file'],
            'pihak_pertama'             => $formData['pihak_pertama'],
            'pihak_kedua'               => $formData['pihak_kedua'],
            "jumlah_anggaran_pumk"      => (int)$formData["jumlah_anggaran_pumk"],
            // "upload_file"               => json_encode($fileNames),
            "status"                    => $status,
            "created_by"                => 1,
            "updated_by"                => 1,
            "created_at"                => date("Y-m-d H:i:s"),
            // "updated_at"                => date("Y-m-d H:i:s")
        ];


        if (!empty($fileData)):
            $uploadDir = 'public/uploads/bast_pumk';

            if(!file_exists($uploadDir)){
                mkdir($uploadDir, 0777, true);
            }

            // foreach ($fileData["upload_file"] as $key => $value) :
            //     $fileNames[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/bast_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // // dd( $path);
            // endforeach;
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
            $create = BastModels::create($save_data);

            // Save Log
            $saveLog = $this->saveLog('bast_pumk', $create->id, "create new record status : " . $status, 1);

            DB::commit();
            return redirect()->route('pumk.bast.index')->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create BAST: ' . $th->getMessage());

            return redirect()->route("pumk.bast.index")->with('error', 'Something went wrong!');
        }

        return redirect()->route("pumk.bast.index");
    }

    public function index()
    {
        return Inertia::render('PUMK/MasterData/BAST/Index');
    }

    public function create()
    {
        $availAssesment = [];

        // Get Assessment base on memo penyalur that has been done / status ( Selesai )
        $alreadyUsed = BastModels::pluck("assessment_pumk_id")->toArray();
        $validAssessmentId = SpmPumModels::where("status", "!=", "draft")->pluck("assessment_pumk_id")->toArray();

        // Merge
        $canUsedId = array_diff($validAssessmentId, $alreadyUsed);
        // $canUsedId = array_values(array_unique(array_merge($alreadyUsed, $validAssessmentId)));
        $availAssesment = Assessment::whereIn("id", $canUsedId)->get(['id', 'nama_file_assessment']);

        // dd($availAssesment);
        return Inertia::render("PUMK/MasterData/BAST/Create", [
            "detailAsessment" => $availAssesment
        ]);
    }

    public function getAssessment()
    {
        return DB::table('assessment_pumk')
            ->select('assessment_pumk.id', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.jumlah_anggaran')
            ->where('assessment_pumk.status', '=', 'selesai')
            ->whereNotIn('assessment_pumk.id', function ($query) {
                $query->select('assessment_pumk_id')
                    ->from('bast_pumk');
            })
            ->get();
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("pumk.bast.index");
        endif;

        // Get Detail PUMK
        // $details = BastModels::where("id", $id)->first();
        $details = BastModels::query()
            ->select('bast_pumk.*', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.jumlah_anggaran')
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'bast_pumk.assessment_pumk_id')
            ->where('bast_pumk.id', $id)
            ->first();

        if (empty($details)) :
            return redirect()->route("pumk.bast.index");
        endif;

        // Create logs
        $this->auditCustomLog(BastModels::class, "Open Detail Tab", $id);

        return Inertia::render("PUMK/MasterData/BAST/Detail", [
            "details" => $details
        ]);
    }
    public function edit($id)
    {
        // Details Memo Penyaluran
        $details = BastModels::where("bast_pumk.id", $id)
            ->select(['bast_pumk.*', 'assessment_pumk.id as assessment_id', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_lembaga'])
            ->join("assessment_pumk", "assessment_pumk.id", "=", "bast_pumk.assessment_pumk_id")
            ->first();

        // List Avail Assessment
        $listSelectedAssessmentId = BastModels::pluck('assessment_pumk_id')->toArray();
        // $availAssesment = Assessment::whereNotIn("id", $listSelectedAssessmentId)->get(['id', 'nama_file_assessment']);

        // Push selected details
        $availAssesment = [
            ["id" => $details->assessment_id, "nama_file_assessment" => $details->nama_file_assessment]
        ];

        // Create logs
        $this->auditCustomLog(BastModels::class, "Open Edit Tab", $id);


        return Inertia::render("PUMK/MasterData/BAST/Edit", [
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
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        $save_data = [
            'assessment_pumk_id'        => $formData['nama_file_assessment'],
            'nama_file_bast'            => $formData['nama_file_bast'],
            'pihak_pertama'             => $formData['pihak_pertama'],
            'pihak_kedua'               => $formData['pihak_kedua'],
            "jumlah_anggaran_pumk"      => (int)$formData["jumlah_anggaran_pumk"],
            // "upload_file"               => json_encode($fileNames),
            "status"                    => $status,
            // "created_by"                => 1,
            "updated_by"                => 1,
            // "created_at"                => date("Y-m-d H:i:s"),
            "updated_at"                => date("Y-m-d H:i:s")
        ];

        // $save_data = [
        //     'assessment_pumk_id'        => $formData['nama_file_assessment'],
        //     'nama_file_bast'            => $formData['nama_file_bast'],
        //     "nomor_bast"                => $formData["nomor_bast"],
        //     "nama_kegiatan"             => $formData["nama_kegiatan"],
        //     // "jumlah_anggaran"           => $this->parseToDecimal($formData["jumlah_anggaran_pumk"]),
        //     "tanggal_fpkk"              => Carbon::parse($formData['tanggal_fpkk'])->format("Y-m-d"),
        //     "estimasi_biaya"            => $this->parseToDecimal($formData["estimasi_biaya"]),
        //     "waktu_pelaksanaan"         => Carbon::parse($formData['waktu_pelaksanaan'])->format("Y-m-d"),
        //     "upload_file"               => json_encode($fileNames),
        //     "status"                    => $status,
        //     "updated_by"                => 1,
        //     "updated_at"                => date("Y-m-d H:i:s")
        // ];
        if (!empty($fileData)):

            // foreach ($fileData["upload_file"] as $key => $value) :
            //     $fileNames[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/bast_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/bast_pumk';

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
            $update = BASTModels::where('id', $id)->update($save_data);

            $saveLog = $this->saveLog('bast_pumk', $id, "update record status : " . $status, 1);

            DB::commit();
            return redirect()->route('pumk.bast.index')->with('success', 'Data updated successfully!');
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error update BAST: ' . $th->getMessage());

            return redirect()->route("pumk.bast.index")->with('error', 'Something went wrong!');
        }

        return redirect()->route("pumk.bast.index");
    }

    public function delete($id)
    {
        $checkExist = BASTModels::where("id", $id)->first();

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {
            BASTModels::where("id", $id)->delete();
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            return false;
            //throw $th;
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
        // $query = HistoryLogModels::where('modules', 'bast_pumk')->get();
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "bast_pumk")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function download($id)
    {

        // Find data
        $search = BastModels::find($id);
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("pumk.bast.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->upload_file);

        if (empty($files)) return redirect()->route("pumk.bast.index")->with('error', 'No file can be downloaded!');

        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/uploads/bast_pumk' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("pumk.bast.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'bast' . $search->nama_file_bast . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.bast.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/uploads/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('bast_pumk', $id, "downloaded file : " . $file, 1);

        // Create logs
        $this->auditCustomLog(BastModels::class, "Download", $id);


        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }
}
