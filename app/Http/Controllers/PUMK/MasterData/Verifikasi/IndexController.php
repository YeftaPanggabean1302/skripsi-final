<?php

namespace App\Http\Controllers\PUMK\MasterData\Verifikasi;

use Adldap\Models\Events\Saved;
use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\FpkkModels;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\PKSModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\MasterData\Models\VerifikasiModels;
use App\Domain\PUMK\RekapPenyaluran\Traits\RekapPenyaluranTraits;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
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
        $query = VerifikasiModels::query()
            ->select('verifikasi_pumk.*', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_lembaga')
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'verifikasi_pumk.assessment_pumk_id');

        // Filter by search term if provided
        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_file_verifikasi', 'like', '%' . $search . '%')
                    ->orWhere('tahun_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere('nama_lembaga', 'like', '%' . $search . '%')
                    ->orWhere('verifikasi_pumk.nomor_perjanjian', 'like', '%' . $search . '%')
                    ->orWhere('verifikasi_pumk.tanggal_verifikasi', 'like', '%' . $search . '%')
                    ->orWhere('verifikasi_pumk.status', 'like', '%' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun_penyaluran', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('verifikasi_pumk.status', $request->input('status'));
        }

        // Sort by request if exist
        if($request->has('sortColumn') && !empty($request->input('sortColumn'))) :

            if (in_array($request->input('sortColumn'), ["nama_lembaga", "tahun_penyaluran"])):
                $query->orderBy("assessment_pumk." . $request->input('sortColumn'), $request->input("sortOrder"));
            else :
                $query->orderBy("verifikasi_pumk.".$request->input('sortColumn'), $request->input("sortOrder"));
            endif;

        else :
            $query->orderBy("verifikasi_pumk.updated_at", "DESC");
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

        $save_data = [
            'assessment_pumk_id'        => $formData['nama_file_assessment'],
            'nama_file_verifikasi'      => $formData['nama_file'],
            "tanggal_verifikasi"        => Carbon::parse($formData['tanggal_verifikasi'])->format("Y-m-d"),
            "status"                    => $status,
            "created_by"                => $curUser->id,
            "updated_by"                => $curUser->id,
            "created_at"                => date("Y-m-d H:i:s"),
        ];

        if (!empty($fileData["upload_file"])):

            // foreach ($fileData["upload_file"] as $key => $value) :
            //     $fileNames[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/verifikasi_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/verifikasi_pumk';
            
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

        if (!empty($fileData["upload_file_pendukung"])):

            foreach ($fileData["upload_file_pendukung"] as $key => $value) :
                $filePendukungNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads/verifikasi_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

            $save_data["upload_file_pendukung"] = json_encode($filePendukungNames);
        endif;

        DB::beginTransaction();

        try {
            // Save data
            $create = VerifikasiModels::create($save_data);

            // Update Rekap Penyaluran
            $idLembagaPenyalurDetail = $create->assessment->lembaga_penyaluran_details_pumk->id;
            $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            $this->setStatusTerkini($idLembagaPenyalurDetail, ($status == 'draft' ? "Draft Verifikasi" : "Verifikasi"), $curUser->id);
            $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ($status == 'draft' ? "Verifikasi" : "FPKK"), $curUser->id);

            // Save Log
            $saveLog = $this->saveLog('verifikasi_pumk', $create->id, "create new record status : " . $status, $curUser->id);

            DB::commit();
            return redirect()->route('pumk.verifikasi.index')->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Verifikasi: ' . $th->getMessage());

            return redirect()->route("pumk.verifikasi.index")->with('error', 'Something went wrong!');
        }

        return redirect()->route("pumk.verifikasi.index");
    }

    public function index()
    {

        return Inertia::render('PUMK/MasterData/Verifikasi/Index');
    }

    public function create()
    {
        $availAssesment = [];

        // Get Assessment base on memo penyalur that has been done / status ( Selesai )
        $alreadyUsed = VerifikasiModels::pluck("assessment_pumk_id")->toArray();
        $validAssessmentId = PKSModels::where("status", "!=", "draft")->pluck("assessment_pumk_id")->toArray();
        // dd($validAssessmentId);

        // Merge
        $canUsedId = array_diff($validAssessmentId, $alreadyUsed);
        // $canUsedId = array_values(array_unique(array_diff($alreadyUsed, $validAssessmentId)));
        // dd($canUsedId);

        $availAssesment = Assessment::whereIn("id", $canUsedId)->get(['id', 'nama_file_assessment']);

        return Inertia::render("PUMK/MasterData/Verifikasi/Create", [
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
                    ->from('verifikasi_pumk');
            })
            ->get();
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("pumk.verifikasi.index");
        endif;

        // Get Detail PUMK
        // $details = VerifikasiModels::where("id", $id)->first();
        $details = VerifikasiModels::query()
            ->select('verifikasi_pumk.*', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.nama_lembaga')
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'verifikasi_pumk.assessment_pumk_id')
            ->where('verifikasi_pumk.id', $id)
            ->first();

        if (empty($details)) :
            return redirect()->route("pumk.verifikasi.index");
        endif;

        $details->nomor_pks     = $details->assessment->pks->nomor_pks;
        $details->upload_file   = (!empty($details->upload_file)) ? implode(", ",  json_decode($details->upload_file)) : "";
        $details->upload_file_pendukung   = (!empty($details->upload_file_pendukung)) ? implode(", ",  json_decode($details->upload_file_pendukung)) : "";

        return Inertia::render("PUMK/MasterData/Verifikasi/Detail", [
            "details" => $details
        ]);
    }

    public function edit($id)
    {
        // Details Memo Penyaluran
        $details = VerifikasiModels::where("verifikasi_pumk.id", $id)
            ->select(['verifikasi_pumk.*', 'assessment_pumk.id as assessment_id', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_lembaga'])
            ->join("assessment_pumk", "assessment_pumk.id", "=", "verifikasi_pumk.assessment_pumk_id")
            ->first();

        // List Avail Assessment
        $listSelectedAssessmentId = VerifikasiModels::pluck('assessment_pumk_id')->toArray();

        $details->nomor_pks = $details->assessment->pks->nomor_pks;
        $details->nama_lembaga_penyalur = $details->assessment->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur;

        // Push selected details
        $availAssesment = [
            ["id" => $details->assessment_id, "nama_file_assessment" => $details->nama_file_assessment, "nomor_pks" => $details->nomor_pks, "nama_lembaga_penyalur" => $details->nama_lembaga_penyalur]
        ];

        return Inertia::render("PUMK/MasterData/Verifikasi/Edit", [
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
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        $save_data = [
            'assessment_pumk_id'        => $formData['nama_file_assessment'],
            'nama_file_verifikasi'      => $formData['nama_file_verifikasi'],
            "tanggal_verifikasi"        => Carbon::parse($formData['tanggal_verifikasi'])->format("Y-m-d"),
            "status"                    => $status,
            "updated_by"                => 1,
            "updated_at"                => date("Y-m-d H:i:s")
        ];

        // dd($save_data);

        if (!empty($fileData["upload_file"])):

            // foreach ($fileData["upload_file"] as $key => $value) :
            //     $fileNames[] = $value->getClientOriginalName();
            //     $path = $value->storeAs('uploads/verifikasi_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // endforeach;
            $uploadDir = 'public/uploads/verifikasi_pumk';
            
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

        if (!empty($fileData["upload_file_pendukung"])):

            foreach ($fileData["upload_file_pendukung"] as $key => $value) :
                $filePendukungNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads/verifikasi_pumk', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

            $save_data["upload_file_pendukung"] = json_encode($filePendukungNames);
        endif;

        DB::beginTransaction();

        try {
            // update data
            $update = VerifikasiModels::where('id', $id)->update($save_data);

            // Update Rekap Penyaluran
            $verifikasi = VerifikasiModels::find($id);
            $idLembagaPenyalurDetail = $verifikasi->assessment->lembaga_penyaluran_details_pumk->id;
            $status_terkini = $this->getStatusTerkini($idLembagaPenyalurDetail);
            if (str_contains($status_terkini, 'Verifikasi')):
                $this->setStatusTerkini($idLembagaPenyalurDetail, ($status == 'draft' ? "Draft Verifikasi" : "Verifikasi"), $curUser->id);
                $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ($status == 'draft' ? "Verifikasi" : "FPKK"), $curUser->id);
                $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            endif;


            $saveLog = $this->saveLog('verifikasi_pumk', $id, "update record status : " . $status, 1);

            DB::commit();
            return redirect()->route('pumk.verifikasi.index')->with('success', 'Data updated successfully!');
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error update Verifikasi: ' . $th->getMessage());

            return redirect()->route("pumk.verifikasi.index")->with('error', 'Something went wrong!');
        }

        return redirect()->route("pumk.verifikasi.index");
    }

    public function delete($id)
    {
        $checkExist = VerifikasiModels::where("id", $id)->first();
        $curUser    = Auth::user();

        if (empty($checkExist)) return;

        DB::beginTransaction();

        $checkFPKK = FpkkModels::where("assessment_pumk_id", $checkExist->assessment_pumk_id)->first();

        if (!empty($checkFPKK)) return response()->json(["messages" => "Data sudah digunakan di FPKK!"], 400);

        try {
            // Update Rekap Penyaluran
            $idLembagaPenyalurDetail = $checkExist->assessment->lembaga_penyaluran_details_pumk->id;
            $this->setUpdateTerakhir($idLembagaPenyalurDetail, date("Y-m-d"), $curUser->name, $curUser->id);
            $this->setStatusTerkini($idLembagaPenyalurDetail, ("PKS"), $curUser->id);
            $this->setTahapanSelanjutnya($idLembagaPenyalurDetail, ("Verifikasi"), $curUser->id);

            VerifikasiModels::where("id", $id)->delete();

            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error delete Verifikasi: ' . $th->getMessage());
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
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "verifikasi_pumk")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function download($id)
    {

        // Find data
        $search = VerifikasiModels::find($id);
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("pumk.verifikasi.index")->with('error', 'Data not found!');

        // Check if file exist
        $upload_file = (empty($search->upload_file)) ? [] : json_decode($search->upload_file);
        $upload_file_pendukung = (empty($search->upload_file_pendukung)) ? [] : json_decode($search->upload_file_pendukung);
        $files = array_unique(array_merge($upload_file, $upload_file_pendukung));

        if (empty($files)) return redirect()->route("pumk.verifikasi.index")->with('error', 'No file can be downloaded!');

        foreach ($files as $key => $file) :

            $fullPath = public_path('storage/uploads/verifikasi_pumk/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("pumk.verifikasi.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'verifikasi' . $search->nama_file_verifikasi . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.verifikasi.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/uploads/verifikasi_pumk/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('verifikasi_pumk', $id, "downloaded file : " . $file, 1);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }
}
