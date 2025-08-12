<?php

namespace App\Http\Controllers\TJSL\Survei;

use Inertia\Inertia;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\MasterData\Models\SurveyTjsl;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use ZipArchive;
use App\Domain\IAM\Models\User;
use App\Services\NotificationService;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;
use Illuminate\Http\Request;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function index(Request $request)
    {
        return Inertia::render('TJSL/Survei/Index', [
            'active' => 'survei',
        ]);
    }

    public function list(Request $request)
    {
        $curUser = Auth::user();
        $user = Auth::user();
        $curUser = Auth::user();
        // Always ensure $permission is a collection
        $permission = collect();
        if (!empty($curUser) && !empty($curUser->role) && !empty($curUser->role->permissions)) {
            $permission = $curUser->role->permissions->pluck('key');
        }
        $query = DB::table('survey_tjsl as survei')
            ->leftJoin('form_survey_awal_tjsl as form', 'survei.fsa_id', '=', 'form.id')
            ->leftJoin('proposal_tjsl as proposal', 'form.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('tema_tjsl as t', 'proposal.tema_id', '=', 't.id')
            ->leftJoin('status_tjsl as st', 'survei.status_id', '=', 'st.id')
            ->leftJoin('users as survei_pic', 'survei.users_pic_id', '=', 'survei_pic.id')
            ->leftJoin('users as form_pic', 'form.users_pic_id', '=', 'form_pic.id')
            ->select(
                'survei.id',
                'survei.tanggal_survey as tanggal_survei',
                'survei.lokasi_alamat ',
                'survei.kegiatan_survey as kegiatan_survei',
                'proposal.tahun',
                'proposal.no_proposal as nomor_proposal',
                'lembaga.nama as nama_lembaga_penerima_bantuan',
                'form.tanggal_fsa as tanggal_fsa',
                DB::raw('COALESCE(survei_pic.name, form_pic.name) as pic_pt_smi'),
                'st.status as status',
            )
            ->whereNull('form.deleted_at');
        if (!$permission->contains('tjsl-survey-change-pic')) {
            $query->where('survei.users_pic_id', $curUser->id);
        }
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('proposal.tahun', 'like', '%' . $search . '%')
                    ->orWhere('proposal.no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('lembaga.nama', 'like', '%' . $search . '%')
                    ->orWhere('form.tanggal_fsa', 'like', '%' . $search . '%')
                    ->orWhere('survei.tanggal_survey', 'like', '%' . $search . '%')
                    ->orWhere('survei_pic.name', 'like', '%' . $search . '%');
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
            $query->orderBy('survei.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.survei.index");
        endif;
        // Get Detail FSA
        $details = SurveyTjsl::with(['fsa.proposal', 'fsa.proposal.lembagaPenerimaBantuan', 'fsa.proposal.tema', 'users', 'status'])
            ->where("id", $id)->first();

        if (empty($details)) :
            return redirect()->route("tjsl.survei.index");
        endif;

        // Create logs
        $this->auditCustomLog(SurveyTjsl::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/Survei/Detail", [
            "details" => $details
        ]);
    }

    public function edit($id)
    {

        if (empty($id)) {
            return redirect()->route("tjsl.survei.index");
        }

        $details = DB::table('survey_tjsl as survei')
            ->leftJoin('form_survey_awal_tjsl as form', 'survei.fsa_id', '=', 'form.id')
            ->leftJoin('proposal_tjsl as proposal', 'form.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('tema_tjsl as t', 'proposal.tema_id', '=', 't.id')
            ->leftJoin('status_tjsl as st', 'survei.status_id', '=', 'st.id')
            ->leftJoin('users as pic_smi', 'survei.users_pic_id', '=', 'pic_smi.id')
            ->select(
                'survei.id',
                'survei.dokument as dokumen_survei',
                'survei.tanggal_survey as tanggal_survei',
                'survei.lokasi_alamat as lokasi_alamat',
                'survei.kegiatan_survey as kegiatan_survei',
                'survei.dokumen_hasil_survey as dokumen_hasil_survei',
                'form.id as fsa_id',
                'proposal.id as proposal_id',
                'proposal.no_proposal',
                'proposal.tahun',
                'proposal.program_kegiatan',
                'pic_smi.name as nama_pic',
                'survei.users_pic_id as users_pic_id', // Tambahkan agar ID PIC tersedia di frontend
                'lembaga.nama as nama',
                't.tema as tema',
                'st.status as status'
            )
            ->where('survei.id', $id)
            ->first();
        if (empty($details)) {
            return redirect()->route("tjsl.survei.index");
        }
        $proposals = Proposal::whereNull('deleted_at')
            ->select('id as proposal_id', 'no_proposal')
            ->get();

        return Inertia::render("TJSL/Survei/Edit", [
            "details" => $details,
            "proposals" => $proposals,
        ]);
    }
    public function getDataProposal(Request $request)
    {
        $proposal_id = $request->input("proposal_id");
        $proposal = Proposal::with(['lembagaPenerimaBantuan'])->find($proposal_id);

        if (!$proposal) {
            return response()->json(['error' => 'Proposal not found'], 404);
        }

        return response()->json([
            "tahun" => $proposal->tahun,
            "no_proposal" => $proposal->no_proposal,
            "nama" => $proposal->lembagaPenerimaBantuan->nama ?? '',
        ]);
    }

    public function update(Request $request)
    {
        $formData = $request->input('form');
        $fileData = $request->file('form.dokumen_survei');
        $fileHasilSurvey = $request->file('form.dokumen_hasil_survey');
        $proposal = $formData['proposal_id'] ?? null;
        $status   = $request->input('status');
        $id       = $request->input('id');
        $curUser  = Auth::user();

        if (empty($id)) {
            return redirect()->route("tjsl.survei.index")->with('error', 'ID tidak ditemukan!');
        }

        // Simpan file dokumen_survei
        $fileNames = [];
        if (!empty($fileData)) {
            if (is_array($fileData)) {
                foreach ($fileData as $file) {
                    if ($file) {
                        $newFileName = fileUploadNameUnix($file->getClientOriginalName());
                        $fileNames[] = $newFileName;
                        $file->storeAs('tjsl/uploads/survei', $newFileName, 'public');
                    }
                }
            } else {
                $newFileName = fileUploadNameUnix($fileData->getClientOriginalName());
                $fileNames[] = $newFileName;
                $fileData->storeAs('tjsl/uploads/survei', $newFileName, 'public');
            }
            } else {
            $oldDokumen = $formData['dokumen_survei'] ?? [];
            if (empty($oldDokumen)) {
                $fileNames = [];
            } else {
                if (is_string($oldDokumen)) {
                    $oldDokumen = json_decode($oldDokumen, true) ?? [];
                }
                if (is_array($oldDokumen)) {
                    $fileNames = $oldDokumen;
                } else {
                    $fileNames = [$oldDokumen];
                }
            }
        }

        $fileNamesHasilSurvey = [];
        if (!empty($fileHasilSurvey)) {
            if (is_array($fileHasilSurvey)) {
                foreach ($fileHasilSurvey as $file) {
                    if ($file) {
                        $newFileName = fileUploadNameUnix($file->getClientOriginalName());
                        $fileNamesHasilSurvey[] = $newFileName;
                        $file->storeAs('tjsl/uploads/survei/hasil', $newFileName, 'public');
                    }
                }
            } else {
                $newFileName = fileUploadNameUnix($fileHasilSurvey->getClientOriginalName());
                $fileNamesHasilSurvey[] = $newFileName;
                $fileHasilSurvey->storeAs('tjsl/uploads/survei/hasil', $newFileName, 'public');
            }
        } else {
            $oldDokumenHasil = $formData['dokumen_hasil_survey'] ?? [];
            if (is_string($oldDokumenHasil)) {
                $oldDokumenHasil = json_decode($oldDokumenHasil, true) ?? [];
            }
            if (is_array($oldDokumenHasil)) {
                $fileNamesHasilSurvey = $oldDokumenHasil;
            } else if (!empty($oldDokumenHasil)) {
                $fileNamesHasilSurvey = [$oldDokumenHasil];
            }
        }

        // Ambil ID Status
        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if (!$status_tjsl) {
            return redirect()->route("tjsl.survei.index")->with('error', 'Status not found!');
        }
        $status_id = $status_tjsl->id;

        $proposal_tjsl = DB::table('proposal_tjsl')->where('id', $proposal)->first();
        if (!$proposal_tjsl) {
            return redirect()->route("tjsl.survei.index")->with('error', 'Nomor proposal not found!');
        }
        $proposal_id = $proposal_tjsl->id;
        $lokasi_alamat = array_filter($formData['lokasi_alamat'] ?? [], function ($v) {
            return !empty($v) && trim($v) !== '';
        });
        // Data yang disimpan
        $save_data = [
            'fsa_id'         => $formData['fsa_id'],
            'tanggal_survey' => Carbon::parse($formData['tanggal_survei'])->format('Y-m-d'),
            'lokasi_alamat'  => json_encode($lokasi_alamat),
            'longitude'      => $formData['longitude'],
            'latitude'       => $formData['latitude'],
            'kegiatan_survey' => $formData['kegiatan_survei'],
            'users_pic_id'   => $formData['users_pic_id'],
            'status_id'      => $status_id,
            'updated_by'     => $curUser->id,
            'updated_at'     => Carbon::now(),
        ];
        if (!empty($fileNames)) :
            $save_data['dokument'] = json_encode($fileNames);
        endif;

        if (!empty($fileNamesHasilSurvey)) :
            $save_data['dokumen_hasil_survey'] = json_encode($fileNamesHasilSurvey);
        endif;
        DB::beginTransaction();

        try {
            // Update data
            SurveyTjsl::where('id', $id)->update($save_data);

            // Simpan log (jika ada fungsi ini)
            $this->saveLog('survey_tjsl', $id, "update record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("tjsl.survei.index")->with('success', 'Data updated successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error update Survei: ' . $th->getMessage());

            return redirect()->route("tjsl.survei.index")->with('error', 'Something went wrong!');
        }
    }

    public function setTidakSurvei(Request $request, $id)
    {
        $survei = SurveyTJSL::findOrFail($id);
        $survei->status_id = $request->input('status_id', 8);
        $survei->save();

        return response()->json([
            'success' => true,
            'message' => 'Status berhasil diubah menjadi Tidak Survei.',
            'data' => $survei,
        ]);
    }

    public function refreshDetail($id)
    {
        if (empty($id)) {
            return response()->json(['success' => false, 'message' => 'ID tidak ditemukan!'], 404);
        }

        // Get Detail FSA beserta relasi
        $details = SurveyTjsl::with([
            'fsa.proposal',
            'fsa.proposal.lembagaPenerimaBantuan',
            'fsa.proposal.tema',
            'fsa.proposal.users',
            'status',
        ])->where("id", $id)->first();

        if (empty($details)) {
            return response()->json(['success' => false, 'message' => 'Data tidak ditemukan!'], 404);
        }

        // Log jika perlu
        $this->auditCustomLog(SurveyTjsl::class, "Open Detail Tab", $id);

        // Kembalikan JSON, bukan Inertia
        return response()->json([
            'success' => true,
            'details' => $details
        ]);
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::where('ids_primary_module', $id)->where("modules", "survey_tjsl")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function download($id)
    {
        $curUser = Auth::user();
        $fileNotExist = [];

        // Ambil data survei
        $survei = SurveyTjsl::with('fsa')->find($id);
        if (empty($survei)) {
            return redirect()->route("tjsl.survei.index")->with('error', 'Data survei tidak ditemukan!');
        }

        // Ambil file survei
        $filesSurvei = json_decode($survei->dokument ?? '[]');

        // Ambil file hasil survey
        $filesHasilSurvey = json_decode($survei->dokumen_hasil_survey ?? '[]');

        // Ambil data FSA (form_survey_awal_tjsl)
        $fsa = $survei->fsa;
        $filesFsa = [];
        if ($fsa && !empty($fsa->dokument)) {
            $filesFsa = json_decode($fsa->dokument);
        }

        // Gabungkan file dan cek keberadaan
        $files = [];
        foreach ($filesSurvei as $file) {
            $fullPath = public_path('storage/tjsl/uploads/survei/' . $file);
            if (File::exists($fullPath)) {
                $files[] = [
                    'path' => $fullPath,
                    'name' => 'survei/' . basename($file)
                ];
            } else {
                $fileNotExist[] = $file;
            }
        }
        // Tambahkan file hasil survey jika ada
        foreach ($filesHasilSurvey as $file) {
            $fullPath = public_path('storage/tjsl/uploads/survei/hasil/' . $file);
            if (File::exists($fullPath)) {
                $files[] = [
                    'path' => $fullPath,
                    'name' => 'survei/hasil/' . basename($file)
                ];
            } else {
                $fileNotExist[] = $file;
            }
        }
        foreach ($filesFsa as $file) {
            $fullPath = public_path('storage/tjsl/uploads/fsa/' . $file);
            if (File::exists($fullPath)) {
                $files[] = [
                    'path' => $fullPath,
                    'name' => 'fsa/' . basename($file)
                ];
            } else {
                $fileNotExist[] = $file;
            }
        }

        if (empty($files)) {
            return redirect()->route("tjsl.survei.index")->with('error', 'No file can be downloaded!');
        }

        // Buat ZIP
        $zip = new ZipArchive();
        $zipFileName = 'dokumen_survei_fsa_' . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.survei.index")->with('error', 'Failed to create zip file!');
        }

        foreach ($files as $file) {
            $zip->addFile($file['path'], $file['name']);
        }
        $zip->close();

        // Log jika perlu
        $this->saveLog('survey_tjsl', $id, "download dokumen survei & fsa", $curUser->id);
        $this->auditCustomLog(SurveyTjsl::class, "Download All", $id);

        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function EditPic(Request $request, $id)
    {
        try {
            $request->validate([
                'users_pic_id' => 'required|exists:users,id',
            ]);

            $user = Auth::user();

            // Ambil data Survey
            $survei = SurveyTjsl::find($id);
            if (!$survei) {
                return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
            }
            $oldPic = $survei->users;

            $survei->users_pic_id = $request->input('users_pic_id');
            $survei->updated_at = Carbon::now();
            $survei->save();

            // Update assessment_tjsl juga jika ada proposal terkait
            $fsa_id = $survei->fsa_id;
            $proposal_id = null;
            if ($fsa_id) {
                $fsa = DB::table('form_survey_awal_tjsl')->where('id', $fsa_id)->first();
                if ($fsa && $fsa->proposal_id) {
                    $proposal_id = $fsa->proposal_id;
                    // Update semua assessment_tjsl yang terkait proposal ini
                    DB::table('assessment_tjsl')
                        ->where('proposal_id', $proposal_id)
                        ->whereNull('deleted_at')
                        ->update([
                            'users_pic_id' => $request->input('users_pic_id'),
                            'updated_at' => Carbon::now(),
                        ]);
                }
            }

            $picUser = User::find($request->input('users_pic_id'));
            $picName = $picUser ? $picUser->name : $request->input('users_pic_id');

            $newPic = $picUser;
            $sendNotification = new NotificationService();

            // send notificationFrom
            $sendNotification->sendPicChangedNotification(
                $oldPic->email,
                $survei->fsa->proposal->no_proposal,
                $survei->fsa->proposal->lembagaPenerimaBantuan->nama,
                $survei->fsa->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPic->name,
                $newPic->name,
                $oldPic->name,
                "Survei"
            );

            // send notificationTo
            $sendNotification->sendPicChangedNotification(
                $newPic->email,
                $survei->fsa->proposal->no_proposal,
                $survei->fsa->proposal->lembagaPenerimaBantuan->nama,
                $survei->fsa->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPic->name,
                $newPic->name,
                $newPic->name,
                "Survei"
            );

            // Simpan log
            $this->saveLog(
                'survey_tjsl',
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
}
