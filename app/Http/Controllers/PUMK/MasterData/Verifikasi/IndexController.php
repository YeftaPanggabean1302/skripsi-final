<?php

namespace App\Http\Controllers\PUMK\MasterData\Verifikasi;
use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\MasterData\Models\VerifikasiModels;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Inertia\Inertia;
use ZipArchive;


class IndexController extends Controller
{
    use LogHistoryTraits;
    use NumbersFormat;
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
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        if (!empty($fileData)):

            foreach ($fileData["upload_file"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        $save_data = [
            'assessment_pumk_id'        => $formData['file_assessment'],
            'nama_file_verifikasi'      => $formData['nama_file'],
            "nomor_perjanjian"          => $formData["nomor_perjanjian"],
            "tanggal_verifikasi"        => Carbon::parse($formData['tanggal_verifikasi'])->format("Y-m-d"),
            "upload_file"               => json_encode($fileNames),
            "status"                    => $status,
            "created_by"                => 1,
            "updated_by"                => 1,
            "created_at"                => date("Y-m-d H:i:s"),
            // "updated_at"                => date("Y-m-d H:i:s")
        ];

        // DB::beginTransaction();

        try {
            // Save data
            $create = VerifikasiModels::create($save_data);

            // Save Log
            $saveLog = $this->saveLog('verifikasi_pumk', $create->id, "create new record", 1);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();

            dd($th);
            // throw $th;
        }

        return redirect()->route("pumk.verifikasi.index");

    }

    public function index() {

        return Inertia::render('PUMK/MasterData/Verifikasi/Index');
    }

    public function create()
    {
        return Inertia::render("PUMK/MasterData/Verifikasi/Create");
    }

    public function getAssessment() {
        return DB::table('assessment_pumk')
        ->select('assessment_pumk.id', 'assessment_pumk.nama_file_assessment')
        ->where('assessment_pumk.status', '=', 'selesai')
        ->whereNotIn('assessment_pumk.id', function($query) {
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

        return Inertia::render("PUMK/MasterData/Verifikasi/Detail", [
            "details" => $details
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) return;

        // Get Detail PUMK
        // $details = VerifikasiModels::where("id", $id)->first();
        $details = VerifikasiModels::query()
        ->select('verifikasi_pumk.*', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.nama_lembaga')
        ->join('assessment_pumk', 'assessment_pumk.id', '=', 'verifikasi_pumk.assessment_pumk_id')
        ->where('verifikasi_pumk.id', $id)
        ->first();

        if (empty($details)) return;

        return Inertia::render("PUMK/MasterData/Verifikasi/Edit", [
            "details" => $details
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

        if (!empty($fileData)):

            foreach ($fileData["upload_file"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        $save_data = [
            'assessment_pumk_id'        => $formData['nama_file_assessment'],
            'nama_file_verifikasi'      => $formData['nama_file_verifikasi'],
            "nomor_perjanjian"          => $formData["nomor_perjanjian"],
            "tanggal_verifikasi"        => Carbon::parse($formData['tanggal_verifikasi'])->format("Y-m-d"),
            "upload_file"               => json_encode($fileNames),
            "status"                    => $status,
            "updated_by"                => 1,
            "updated_at"                => date("Y-m-d H:i:s")
        ];

        DB::beginTransaction();

        try {
            // update data
            $update = VerifikasiModels::where('id', $id)->update($save_data);

            $saveLog = $this->saveLog('verifikasi_pumk', $id, "update record", 1);

            DB::commit();
        } catch (\Throwable $th) {

            DB::rollBack();

            dd($th);
            //throw $th;
        }

        return redirect()->route("pumk.verifikasi.index");
    }

    public function delete($id)
    {
        $checkExist = VerifikasiModels::where("id", $id)->first();

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {
            VerifikasiModels::where("id", $id)->delete();
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            return false;
            //throw $th;
        }
    }
    public function detailAssessment() {
        $query = Assessment::all();

        return [
            'data' => $query
        ];
    }

    public function getHistoryLogs()
    {
        $query = HistoryLogModels::where('modules', 'verifikasi_pumk')->get();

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
        $files = json_decode($search->upload_file);

        if (empty($files)) return redirect()->route("pumk.verifikasi.index")->with('error', 'No file can be downloaded!');

        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = storage_path('app/public/uploads/' . $file);
            // $fullPath = public_path('storage/uploads/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("pumk.verifikasi.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'verifikasi'.$search->nama_file_verifikasi.'.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.verifikasi.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = storage_path('app/public/uploads/' . $file);
            // $fullPath = public_path('storage/uploads/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }
}
