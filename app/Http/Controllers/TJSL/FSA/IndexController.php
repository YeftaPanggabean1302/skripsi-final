<?php

namespace App\Http\Controllers\TJSL\FSA;

use App\Domain\TJSL\MasterData\Models\FSA;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\FSA as FSAModels;
use App\Domain\TJSL\MasterData\Models\SurveyTjsl as SurveyTjsl;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;
use ZipArchive;
use Illuminate\Support\Facades\File;
use PDO;
use App\Domain\IAM\Models\User;
use App\Services\NotificationService;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;
    public function index()
    {
        return Inertia::render('TJSL/MasterData/FSA/Index');
    }

    public function list(Request $request)
    {
        $curUser = Auth::user();
        // Always ensure $permission is a collection
        $permission = collect();
        if (!empty($curUser) && !empty($curUser->role) && !empty($curUser->role->permissions)) {
            $permission = $curUser->role->permissions->pluck('key');
        }

        $query = DB::table('form_survey_awal_tjsl as form')
            ->leftJoin('proposal_tjsl as proposal', 'form.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('tema_tjsl as t', 'proposal.tema_id', '=', 't.id')
            ->leftJoin('status_tjsl as st', 'form.status_id', '=', 'st.id')
            ->leftJoin('users as pic_smi', 'form.users_pic_id', '=', 'pic_smi.id')
            ->select(
                'form.id',
                'proposal.tahun',
                'proposal.no_proposal as nomor_proposal',
                'pic_smi.name as pic_pt_smi',
                'form.tanggal_fsa',
                'form.jumlah_bantuan_diajukan as jumlah_bantuan',
                'lembaga.nama',
                'st.status as status',
                't.tema as tema',
            )
            ->whereNull('form.deleted_at');

        if (!$permission->contains('tjsl-fsa-change-pic')) {
            $query->where('form.users_pic_id', $curUser->id);
        }

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('proposal.tahun', 'like', '%' . $search . '%')
                    ->orWhere('proposal.no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('lembaga.nama', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(form.tanggal_fsa, 'dd/MM/yyyy')"), 'like', "%$search%")
                    ->orWhere('form.jumlah_bantuan_diajukan', 'like', '%' . $search . '%')
                    ->orWhere('pic_smi.name', 'like', '%' . $search . '%');
            });
        }
        // Filter by PIC
        if ($request->has('pic') && !empty($request->input('pic'))) {
            $query->where('form.users_pic_id', $request->input('pic'));
        }
        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('proposal.tahun', $request->input('year'));
        }
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('form.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));
        return [
            'data' => $data
        ];
    }

    public function create()
    {

        $curUser = Auth::user();
        $proposals = Proposal::whereNull('proposal_tjsl.deleted_at')
            ->where('status_proposal_id', 5)
            ->where('users_pic_id', $curUser->id)
            ->whereNotExists(function ($query) {
                $query->select(DB::raw(1))
                    ->from('form_survey_awal_tjsl')
                    ->whereRaw('form_survey_awal_tjsl.proposal_id = proposal_tjsl.id')
                    ->whereNull('form_survey_awal_tjsl.deleted_at');
            })
            ->leftJoin('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->select('proposal_tjsl.id', 'proposal_tjsl.no_proposal', 'lembaga_penerima_bantuan_tjsl.nama as nama_lembaga')
            ->get();

        $dataProposals = [];
        foreach ($proposals as $value) {
            $dataProposals[] = [
                "id" => $value->id,
                "no_proposal" => $value->no_proposal . ' - ' . ($value->nama_lembaga ?? ''),
            ];
        }

        return Inertia::render('TJSL/MasterData/FSA/Create', [
            "proposals" => $dataProposals,
        ]);
    }

    public function getDataProposal(Request $request)
    {
        $proposal_id = $request->input("proposal_id");
        $proposal = Proposal::with(['lembagaPenerimaBantuan', 'tema', 'users'])->find($proposal_id);

        if (!$proposal) {
            return response()->json(['error' => 'Proposal not found'], 404);
        }

        return response()->json([
            "tahun" => $proposal->tahun,
            "no_proposal" => $proposal->no_proposal,
            "program_kegiatan" => $proposal->program_kegiatan,
            "nama" => $proposal->lembagaPenerimaBantuan->nama ?? '',
            "nama_pic" => $proposal->users->name ?? '',
            "tema" => $proposal->tema->tema ?? '',
            "jumlah_bantuan" => $proposal->jumlah_bantuan,
        ]);
    }

    public function store(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form.dokument');
        $proposal   = $formData['proposal_id'] ?? null;
        $status     = $request->input("status");
        $curUser    = Auth::user();

        if (!empty($fileData)) {
            $fileNames = [];
            // Jika multiple file
            if (is_array($fileData)) {
                foreach ($fileData as $file) {
                    $newFileName = fileUploadNameUnix($file->getClientOriginalName());
                    $fileNames[] = $newFileName;
                    $file->storeAs('tjsl/uploads/fsa', $newFileName, 'public');
                }
            } else {
                $newFileName = fileUploadNameUnix($fileData->getClientOriginalName());
                $fileNames[] = $newFileName;
                $fileData->storeAs('tjsl/uploads/fsa', $newFileName, 'public');
            }
        }
        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.fsa.index")->with('error', 'Status not found!');
        }
        $proposal_tjsl = DB::table('proposal_tjsl')->where('id', $proposal)->first();
        if ($proposal_tjsl) {
            $proposal_id = $proposal_tjsl->id;
            $jumlah_bantuan_diajukan = $proposal_tjsl->jumlah_bantuan;
            $users_pic_id = $proposal_tjsl->users_pic_id; // Ambil dari tabel proposal_tjsl
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.fsa.index")->with('error', 'nomor proposal not found!');
        }
        Log::info('Proposal jumlah_bantuan:', ['jumlah_bantuan' => $proposal_tjsl->jumlah_bantuan]);
        $save_data = [
            'proposal_id'            => $proposal_id,
            'users_pic_id'           => $users_pic_id,
            'tanggal_fsa' => !empty($formData["tanggal_fsa"])
                ? Carbon::parse($formData["tanggal_fsa"])->format('Y-m-d')
                : null,
            'jumlah_bantuan_diajukan' => $jumlah_bantuan_diajukan,
            'tahapan'                => $formData['tahapan'],
            'dokument'               => json_encode($fileNames ?? []),
            'created_by'            => $curUser->id,
            'updated_by'            => $curUser->id,
            'created_at'            => Carbon::now(),
            'updated_at'            => Carbon::now(),
            'status_id'             => $status_id,
            'survei'                => $formData['diperlukan_survei'] ?? 0
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = FSA::create($save_data);

            // Auto create survey if requested
            if ($save_data['survei'] == 1) {
                SurveyTjsl::updateOrCreate(
                    ['fsa_id' => $create->id],
                    [
                        'users_pic_id' => $save_data['users_pic_id'],
                        'status_id'    => 1, // Baru
                        'created_by'   => $curUser->id,
                        'updated_by'   => $curUser->id,
                    ]
                );
            }

            // Save Log
            $saveLog = $this->saveLog('form_survey_awal_tjsl', $create->id, "create new record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("tjsl.fsa.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Form Survey Awal: ' . $th->getMessage());

            return redirect()->route("tjsl.fsa.index")->with('error', 'Something went wrong!');
        }
    }


    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'form_survey_awal_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function update(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form.dokument');
        $proposal   = $formData['proposal_id'] ?? null;
        $status     = $request->input("status");
        $id         = $request->input("id");
        $curUser    = Auth::user();

        if (empty($id)) {
            return redirect()->route("tjsl.fsa.index")->with('error', 'ID tidak ditemukan!');
        }

        // Inisialisasi default fileNames
        $fileNames = [];

        // Jika ada file baru diupload, proses seperti biasa
        if (!empty($fileData)) {
            if (is_array($fileData)) {
                foreach ($fileData as $file) {
                    $newFileName = fileUploadNameUnix($file->getClientOriginalName());
                    $fileNames[] = $newFileName;
                    $file->storeAs('tjsl/uploads/fsa', $newFileName, 'public');
                }
            } else {
                $newFileName = fileUploadNameUnix($fileData->getClientOriginalName());
                $fileNames[] = $newFileName;
                $fileData->storeAs('tjsl/uploads/fsa', $newFileName, 'public');
            }
        } else {
            if (!empty($formData['dokument']) && is_array($formData['dokument'])) {
                $fileNames = $formData['dokument'];
            }
        }

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.fsa.index")->with('error', 'Status not found!');
        }
        $proposal_tjsl = DB::table('proposal_tjsl')->where('id', $proposal)->first();
        if ($proposal_tjsl) {
            $proposal_id = $proposal_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.fsa.index")->with('error', 'nomor proposal not found!');
        }

        $save_data = [
            'proposal_id'            => $proposal_id,
            'tanggal_fsa'            => Carbon::parse($formData["tanggal_fsa"])->format('Y-m-d'),
            'jumlah_bantuan_diajukan' => (int) str_replace('.', '', $formData['jumlah_bantuan_diajukan']),
            'tahapan'                => $formData['tahapan'],
            'dokument'               => json_encode($fileNames ?? []),
            'updated_by'            => $curUser->id,
            'updated_at'            => Carbon::now(),
            'status_id'             => $status_id,
            'survei'                => isset($formData['diperlukan_survei']) ? ($formData['diperlukan_survei'] ? 1 : 0) : 0, // add survei field
        ];

        DB::beginTransaction();

        try {
            // update data
            $update = FSA::where('id', $id)->update($save_data);

            // Auto handle survey based on 'survei' flag
            if ($save_data['survei'] == 1) {
                // If needs survey, ensure record exists in survey_tjsl
                $fsa = FSA::find($id);
                SurveyTjsl::updateOrCreate(
                    ['fsa_id' => $id],
                    [
                        'users_pic_id' => $fsa->users_pic_id,
                        'status_id'    => 1, // Baru
                        'updated_by'   => $curUser->id,
                        // Don't overwrite created_by if it already exists
                    ]
                );
            } else {
                // If no longer needs survey, delete the record from survey_tjsl
                SurveyTjsl::where('fsa_id', $id)->delete();
            }

            // Save Log
            $saveLog = $this->saveLog('form_survey_awal_tjsl', $id, "update record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("tjsl.fsa.index")->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error update Form Survey Awal: ' . $th->getMessage());

            return redirect()->route("tjsl.fsa.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {

        if (empty($id)) :
            return redirect()->route("tjsl.fsa.index");
        endif;
        // Get Detail FSA
        $details = FSA::with(['proposal.lembagaPenerimaBantuan', 'proposal.tema', 'users', 'status'])
            ->where("id", $id)->first();
        if (empty($details)) :
            return redirect()->route("tjsl.fsa.index");
        endif;

        // Create logs
        $this->auditCustomLog(FSA::class, "Open Detail Tab", $id);
        return Inertia::render("TJSL/MasterData/FSA/Detail", [
            "details" => $details
        ]);
    }

    public function delete($id)
    {
        $checkExist = FSA::find($id);
        if (empty($checkExist)) return;

        // Cek apakah ada survey_tjsl dengan status "survei"
        $surveyStatusSurvey = DB::table('survey_tjsl as s')
            ->join('status_tjsl as st', 's.status_id', '=', 'st.id')
            ->where('s.fsa_id', $id)
            ->where('st.status', 'survei')
            ->exists();

        if ($surveyStatusSurvey) {
            // Tidak boleh dihapus jika ada survey_tjsl status "survei"
            return response()->json([
                'success' => false,
                'messages' => 'Data sudah digunakan di Survei!'
            ], 403);
        }

        DB::beginTransaction();

        try {
            // Hapus survey_tjsl yang berelasi
            SurveyTjsl::where('fsa_id', $id)->delete();
            $checkExist->delete();
            $this->deleteLog("form_awal_tjsl", $id);
            DB::commit();
            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error delete Form Survey Awal: ' . $th->getMessage());
            return false;
        }
    }

    public function download($id)
    {
        // Find data
        $search = FSAModels::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("tjsl.fsa.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->dokument);

        if (empty($files)) return redirect()->route("tjsl.fsa.index")->with('error', 'No file can be downloaded!');
        // dd($files);
        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/tjsl/uploads/fsa/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("tjsl.proposal.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'fsa_' . $search->nama_file_assessment . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.fsa.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/tjsl/uploads/fsa/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('form_survey_awal_tjsl', $id, "download dokumen form screening awal", $curUser->id);

        // Create logs
        $this->auditCustomLog(FSAModels::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function edit($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.fsa.index");
        }
        $details = DB::table('form_survey_awal_tjsl as form')
            ->leftJoin('proposal_tjsl as proposal', 'form.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('tema_tjsl as tema', 'proposal.tema_id', '=', 'tema.id')
            ->leftJoin('status_tjsl as status', 'form.status_id', '=', 'status.id')
            ->leftJoin('users as pic_smi', 'form.users_pic_id', '=', 'pic_smi.id')
            ->select(
                'form.*',
                'proposal.no_proposal',
                'proposal.tahun',
                'proposal.program_kegiatan',
                'lembaga.nama as nama',
                'pic_smi.name as nama_pic',
                'tema.tema as tema',
                'status.status as status',
            )
            ->where('form.id', $id)
            ->first();

        if (empty($details)) {
            return redirect()->route("tjsl.fsa.index");
        }

        // Jika perlu, ambil data proposal untuk dropdown (seperti di create)
        $proposals = Proposal::whereNull('deleted_at')
            ->select('id as proposal_id', 'no_proposal')
            ->get();

        return Inertia::render("TJSL/MasterData/FSA/Edit", [
            "details" => $details,
            "proposals" => $proposals,
        ]);
    }

    public function EditPic(Request $request, $id)
    {
        try {
            $request->validate([
                'users_pic_id' => 'required|exists:users,id',
            ]);

            $user = Auth::user();

            // Ambil data FSA
            $fsa = FSA::find($id);
            $oldPic = $fsa->users;

            if (!$fsa) {
                return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
            }

            // Update users_pic_id di form_survey_awal_tjsl
            $fsa->users_pic_id = $request->input('users_pic_id');
            $fsa->updated_at = Carbon::now();
            $fsa->save();

            // Update users_pic_id di survey_tjsl jika status_id 1 atau 8
            $surveys = SurveyTjsl::where('fsa_id', $id)->get();
            foreach ($surveys as $survey) {
                if (in_array($survey->status_id, [1, 8])) {
                    $survey->users_pic_id = $request->input('users_pic_id');
                    $survey->updated_at = Carbon::now();
                    $survey->save();
                }
                // Jika status_id == 7, tidak diubah
            }

            $picUser = User::find($request->input('users_pic_id'));
            $picName = $picUser ? $picUser->name : $request->input('users_pic_id');

            $newPic = $picUser;

            $sendNotification = new NotificationService();

            // send notificationFrom
            $sendNotification->sendPicChangedNotification(
                $oldPic->email,
                $fsa->proposal->no_proposal,
                $fsa->proposal->lembagaPenerimaBantuan->nama,
                $fsa->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPic->name,
                $newPic->name,
                $oldPic->name,
                "FSA"
            );

            // send notificationTo
            $sendNotification->sendPicChangedNotification(
                $newPic->email,
                $fsa->proposal->no_proposal,
                $fsa->proposal->lembagaPenerimaBantuan->nama,
                $fsa->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPic->name,
                $newPic->name,
                $newPic->name,
                "FSA"
            );

            // Simpan log
            $this->saveLog(
                'form_survey_awal_tjsl',
                $id,
                "update user pic to: " . $picName,
                $user ? $user->id : null
            );

            return response()->json(['success' => true, 'message' => 'PIC berhasil diupdate.']);
        } catch (\Throwable $th) {
            Log::error('Error updating users_pic_id: ' . $th->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to update PIC.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    public function getAllPicNames()
    {
        $users = User::select('id', 'name')->orderBy('name')->get();
        return response()->json($users);
    }

    public function refreshDetail($id)
    {
        if (empty($id)) {
            return response()->json(['success' => false, 'message' => 'ID tidak ditemukan!'], 404);
        }

        // Get Detail FSA beserta relasirta relasi
        $details = FSA::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.tema',
            'proposal.users',
            'status'
        ])->where("id", $id)->first();

        if (empty($details)) {
            return response()->json(['success' => false, 'message' => 'Data tidak ditemukan!'], 404);
        }

        // Log jika perlu
        $this->auditCustomLog(FSA::class, "Open Detail Tab", $id);

        // Kembalikan JSON, bukan Inertia Inertia
        return response()->json([
            'success' => true,
            'details' => $details
        ]);
    }
}
