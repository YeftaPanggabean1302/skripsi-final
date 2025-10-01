<?php

namespace App\Http\Controllers\TJSL\MasterData\Pks;

use App\Domain\IAM\Models\User;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\PksTjsl;
use App\Domain\TJSL\MasterData\Models\SuratPernyataan;
use App\Http\Controllers\Controller;
use App\Services\NotificationService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;
    public function index()
    {
        return Inertia::render('TJSL/MasterData/PKS/Index');
    }

    public function list(Request $request)
    {
        $users_pic_id = Auth::user()->id;
        $permissions = Auth::user()->role->permissions->pluck('key')->toArray();

        // lanjut query
        $query = PksTjsl::with(['suratPernyataan'])
            ->leftJoin('surat_pernyataan_tjsl', 'perjanjian_kerjasama_tjsl.surat_pernyataan_id', '=', 'surat_pernyataan_tjsl.id')
            ->leftJoin('proposal_tjsl', 'surat_pernyataan_tjsl.proposal_id', '=', 'proposal_tjsl.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->leftJoin('status_tjsl as st', 'perjanjian_kerjasama_tjsl.status_id', '=', 'st.id')
            ->leftJoin('users', 'surat_pernyataan_tjsl.users_pic_id', '=', 'users.id')
            ->select(
                'perjanjian_kerjasama_tjsl.id',
                'surat_pernyataan_tjsl.tahun as tahun_penyaluran',
                'proposal_tjsl.no_proposal as nomor_proposal',
                'lembaga_penerima_bantuan_tjsl.nama as nama_lembaga_penerima_bantuan',
                'perjanjian_kerjasama_tjsl.nomor_pks as nomor_pks',
                DB::raw("FORMAT(perjanjian_kerjasama_tjsl.tanggal, 'dd/MM/yyyy') as tanggal"),
                'st.status as status',
                'perjanjian_kerjasama_tjsl.created_at',
                'perjanjian_kerjasama_tjsl.updated_at',
                'users.name as pic_pt_smi'
            )->when(
                !in_array('tjsl-pks-change-pic', $permissions),
                function ($q) use ($users_pic_id) {
                    $q->where('surat_pernyataan_tjsl.users_pic_id', $users_pic_id);
                }
            );

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('lembaga_penerima_bantuan_tjsl.nama', 'like', "%$search%")
                    ->orWhere('proposal_tjsl.no_proposal', 'like', "%$search%")
                    ->orWhere('surat_pernyataan_tjsl.tahun', 'like', "%$search%")
                    ->orWhere('st.status', 'like', "%$search%")
                    ->orWhere('perjanjian_kerjasama_tjsl.nomor_pks', 'like', "%$search%")
                    ->orWhere(DB::raw("FORMAT(perjanjian_kerjasama_tjsl.tanggal, 'dd/MM/yyyy')"), 'like', "%$search%");
            });
        }

        if ($request->has('pic') && !empty($request->input('pic'))) {
            $query->where('surat_pernyataan_tjsl.users_pic_id', $request->input('pic'));
        }

        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('surat_pernyataan_tjsl.tahun', $request->input('year'));
        }
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('surat_pernyataan_tjsl.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        // Add index number to each item and replace null with '-'
        $data->getCollection()->transform(function ($item, $key) use ($data) {
            $item->index = $data->firstItem() + $key;
            foreach ($item->getAttributes() as $attr => $value) {
                if (is_null($value)) {
                    $item->$attr = '-';
                }
            }
            return $item;
        });

        return [
            'data' => $data
        ];
    }

    public function detail($id)
    {
        $pks = PksTjsl::with([
            'suratPernyataan',
            'suratPernyataan.proposal',
            'suratPernyataan.proposal.lembagaPenerimaBantuan',
            'suratPernyataan.status',
            'suratPernyataan.users',
            'suratPernyataan.proposal.assessment',
            'suratPernyataan.proposal.assessment.tema',
            'status'
        ])
            ->findOrFail($id);

        // Create logs
        $this->auditCustomLog(PksTjsl::class, "Detail PKS", $pks->id);

        return Inertia::render('TJSL/MasterData/PKS/Detail', [
            'details' => $pks
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.surat-pernyataan.index");
        }

        $getDataSP = PksTjsl::with([
            'suratPernyataan',
            'suratPernyataan.proposal',
            'suratPernyataan.proposal.lembagaPenerimaBantuan',
            'suratPernyataan.status',
            'suratPernyataan.users',
            'suratPernyataan.proposal.assessment',
            'suratPernyataan.proposal.assessment.tema',
            'status'
        ])->where('id', $id)->first();

        $details = [
            'id' => $getDataSP->id,
            'tahun_penerima_bantuan' => $getDataSP->suratPernyataan->tahun ?? null,
            'nomor_proposal' => $getDataSP->suratPernyataan->proposal->no_proposal ?? null,
            'lembaga_penerima_bantuan' => $getDataSP->suratPernyataan->proposal->lembagaPenerimaBantuan->nama ?? null,
            'nama_file_assesment' => $getDataSP->suratPernyataan->proposal->assessment->nama_file ?? null,
            'sektor_tjsl' => $getDataSP->suratPernyataan->proposal->assessment->tema->tema ?? null,
            'program_kegiatan' => $getDataSP->suratPernyataan->proposal->program_kegiatan ?? null,
            'nominal_bantuan' => $getDataSP->suratPernyataan->proposal->assessment->jumlah_bantuan_disetujui ?? null,
            'nomor_pks' => $getDataSP->nomor_pks ?? null,
            'nama_pks' => $getDataSP->nama_pks ?? null,
            'tanggal_pks' => $getDataSP->tanggal ? Carbon::parse($getDataSP->tanggal)->format('Y-m-d') : null,
            // 'nomor_pihak_kedua' => $getDataSP->nomer_pihak_kedua ?? null,
            'pic_pt_smi' => $getDataSP->suratPernyataan->users->name ?? null,
            'upload_file_legal_review' => $getDataSP->file_legal_review ?? null,
            'upload_file_pks' => $getDataSP->file_pks ?? null,

        ];

        if (empty($details)) {
            return redirect()->route("tjsl.surat-pernyataan.index");
        }

        if (!empty($getDataSP->file_legal_review)) {
            $decodedFileLegalReview = json_decode($getDataSP->file_legal_review, true);
            $details['upload_file_legal_review'] = is_array($decodedFileLegalReview) ? $decodedFileLegalReview : [];
        } else {
            $details['upload_file_legal_review'] = [];
        }

        if (!empty($getDataSP->file_pks)) {
            $decodedFilePks = json_decode($getDataSP->file_pks, true);
            $details['upload_file_pks'] = is_array($decodedFilePks) ? $decodedFilePks : [];
        } else {
            $details['upload_file_pks'] = [];
        }

        return Inertia::render("TJSL/MasterData/PKS/Edit", [
            "details" => $details
        ]);
    }

    public function update(Request $request)
    {
        if ($request->input('status') === 'Selesai') {
            $request->validate([
                'id' => 'required|exists:perjanjian_kerjasama_tjsl,id',
                'form.nama_pks' => 'required|string|max:300',
                'form.nomor_pks' => 'required|string|max:300',
                'form.tanggal_pks' => 'required|date',
                // 'form.nomor_pihak_kedua' => 'nullable|string|max:255',
                'form.upload_file_legal_review' => 'nullable',
                'form.upload_file_legal_review.*' => 'file|mimes:pdf|max:10240', // Max 10MB
                'form.upload_file_pks' => 'nullable',
                'form.upload_file_pks.*' => 'file|mimes:pdf|max:10240', // Max 10MB
            ]);
        }

        $data = $request->input('form');
        $status = $request->input('status');
        $id = $request->input('id');

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.pks.index")->with('error', 'Status not found!');
        }

        try {
            $oldPks = PksTjsl::findOrFail($id);
            $uploadFilePks = [];
            if ($request->hasFile('form.upload_file_pks')) {
                // Hapus gambar lama jika ada
                $oldImages = json_decode($oldPks->file_pks, true);
                if (is_array($oldImages)) {
                    foreach ($oldImages as $oldImage) {
                        $oldPath = storage_path('app/public/tjsl/uploads/pks/' . $oldImage);
                        if (file_exists($oldPath)) {
                            @unlink($oldPath);
                        }
                    }
                }
                // Simpan gambar baru
                foreach ($request->file('form.upload_file_pks') as $file) {
                    $uploadFilePks[] = fileUploadNameUnix($file->getClientOriginalName());
                    $file->storeAs('tjsl/uploads/pks', fileUploadNameUnix($file->getClientOriginalName()), 'public');
                }
            } else {
                // If no new files are uploaded, keep the existing file names
                $uploadFilePks = json_decode($oldPks->file_pks, true);
            }

            $uploadLegalReview = [];
            if ($request->hasFile('form.upload_file_legal_review')) {
                // Hapus gambar lama jika ada
                $oldImages = json_decode($oldPks->file_legal_review, true);
                if (is_array($oldImages)) {
                    foreach ($oldImages as $oldImage) {
                        $oldPath = storage_path('app/public/tjsl/uploads/pks/' . $oldImage);
                        if (file_exists($oldPath)) {
                            @unlink($oldPath);
                        }
                    }
                }
                // Simpan gambar baru
                foreach ($request->file('form.upload_file_legal_review') as $file) {
                    $uploadLegalReview[] = fileUploadNameUnix($file->getClientOriginalName());
                    $file->storeAs('tjsl/uploads/pks', fileUploadNameUnix($file->getClientOriginalName()), 'public');
                }
            } else {
                // If no new files are uploaded, keep the existing file names
                $uploadLegalReview = json_decode($oldPks->file_legal_review, true);
            }

            $pks = PksTjsl::findOrFail($id);
            $pks->update([
                'nama_pks' => $data['nama_pks'] ?? null,
                'nomor_pks' => $data['nomor_pks'] ?? null,
                'tanggal' => $data['tanggal_pks'] ? Carbon::parse($data['tanggal_pks'])->format('Y-m-d') : null,
                // 'nomer_pihak_kedua' => $data['nomor_pihak_kedua'] ?? null,
                'file_legal_review' => $uploadLegalReview ? json_encode($uploadLegalReview, JSON_UNESCAPED_UNICODE) : null,
                'file_pks' => $uploadFilePks ? json_encode($uploadFilePks, JSON_UNESCAPED_UNICODE) : null,
                'status_id' => $status_id,
                'updated_by' => Auth::user()->id ?? null,
            ]);

            // Create logs
            $this->saveLog('perjanjian_kerjasama_tjsl', $id, "update record : ", Auth::user()->id);

            DB::commit();
            return redirect()->route('tjsl.pks.index')->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {
            DB::rollback();
            Log::error('Error updating Perjanjian Kerja Sama: ' . $th->getMessage());
            return redirect()->route("tjsl.pks.index")->with('error', 'Something went wrong!');
        }
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'perjanjian_kerjasama_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function editPic(Request $request, $id)
    {
        try {
            $request->validate([
                'users_pic_id' => 'required|exists:users,id',
            ]);

            $user = Auth::user();
            $suratPernyataan = SuratPernyataan::find($id);
            $oldPic = $suratPernyataan->users;
            if (!$suratPernyataan) {
                return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
            }

            $suratPernyataan->users_pic_id = $request->input('users_pic_id');
            $suratPernyataan->updated_at = Carbon::now();
            $suratPernyataan->save();

            $picUser = User::find($request->input('users_pic_id'));
            $picName = $picUser ? $picUser->name : $request->input('users_pic_id');

            $newPic = $picUser;
            $sendNotification = new NotificationService();

            // send notificationFrom
            $sendNotification->sendPicChangedNotification(
                $oldPic->email,
                $suratPernyataan->proposal->no_proposal,
                $suratPernyataan->proposal->lembagaPenerimaBantuan->nama,
                $suratPernyataan->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPic->name,
                $newPic->name,
                $oldPic->name,
                "PKS"
            );

            // send notificationTo
            $sendNotification->sendPicChangedNotification(
                $newPic->email,
                $suratPernyataan->proposal->no_proposal,
                $suratPernyataan->proposal->lembagaPenerimaBantuan->nama,
                $suratPernyataan->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPic->name,
                $newPic->name,
                $newPic->name,
                "PKS"
            );

            $this->saveLog(
                'surat_pernyataan_tjsl',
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

    public function refreshDetail($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.pks.index");
        }

        $pks = PksTjsl::with([
            'suratPernyataan',
            'suratPernyataan.proposal',
            'suratPernyataan.proposal.lembagaPenerimaBantuan',
            'suratPernyataan.status',
            'suratPernyataan.users',
            'suratPernyataan.proposal.assessment',
            'suratPernyataan.proposal.assessment.tema',
            'status'
        ])
            ->findOrFail($id);

        // Create logs
        $this->auditCustomLog(PksTjsl::class, "Open Detail Tab", $id);

        // Return JSON, not Inertia
        return response()->json([
            'success' => true,
            'details' => $pks
        ]);
    }

    public function download($id)
    {
        // Find Surat Pernyataan data
        $surat = PksTjsl::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($surat)) {
            return redirect()->route("tjsl.pks.index")->with('error', 'Data not found!');
        }

        // Check if file exists
        $files = [];
        $filePks = json_decode($surat->file_pks, true);
        $fileLegalReview = json_decode($surat->file_legal_review, true);

        if (is_array($filePks)) {
            $files = array_merge($files, $filePks);
        }
        if (is_array($fileLegalReview)) {
            $files = array_merge($files, $fileLegalReview);
        }

        if (empty($files)) {
            return redirect()->route("tjsl.pks.index")->with('error', 'No file can be downloaded!');
        }

        foreach ($files as $file) {
            $fullPath = public_path('storage/tjsl/uploads/pks/' . $file);
            if (!file_exists($fullPath)) {
                $fileNotExist[] = $file;
            }
        }

        if (count($fileNotExist) === count($files)) {
            return redirect()->route("tjsl.pks.index")->with('error', 'No file can be downloaded!');
        }

        // Create a new zip file
        $zip = new \ZipArchive();
        $zipFileName = 'pks_' . $surat->id . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, \ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.pks.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            $fullPath = public_path('storage/tjsl/uploads/pks/' . $file);
            if (file_exists($fullPath)) {
                $zip->addFile($fullPath, basename($fullPath));
            }
        }

        $zip->close();

        $this->saveLog('perjanjian_kerjasama_tjsl', $id, "download dokumen Surat Pernyataan", $curUser->id);
        $this->auditCustomLog(SuratPernyataan::class, "Download", $id);

        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }
}
