<?php

namespace App\Http\Controllers\TJSL\MasterData\Bast;

use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\MasterData\Models\BastTjsl;
use App\Domain\TJSL\MasterData\Models\Proposal as ModelsProposal;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Domain\TJSL\Traits\Proposal as ProposalTrait;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Services\NotificationService;
use Inertia\Inertia;

class IndexController extends Controller
{
    use ProposalTrait;
    use LogHistoryTjslTraits;

    public function index()
    {
        return Inertia::render('TJSL/MasterData/BAST/Index');
    }

    public function list(Request $request)
    {
        $users_pic_id = Auth::user()->id;
        $permissions = Auth::user()->role->permissions->pluck('key')->toArray();

        // lanjut query untuk BAST
        $query = BastTjsl::with(['proposal'])
            ->leftJoin('proposal_tjsl', 'bast_tjsl.proposal_id', '=', 'proposal_tjsl.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->leftJoin('status_tjsl as st', 'bast_tjsl.status_id', '=', 'st.id')
            ->leftJoin('assessment_tjsl', 'proposal_tjsl.id', '=', 'assessment_tjsl.proposal_id')
            ->leftJoin('users', 'bast_tjsl.users_pic_id', '=', 'users.id')
            ->select(
                'bast_tjsl.id',
                'proposal_tjsl.tahun as tahun_penyaluran',
                'proposal_tjsl.no_proposal as nomor_proposal',
                'assessment_tjsl.nama_file as nama_assessment',
                'lembaga_penerima_bantuan_tjsl.nama as lembaga_penerima_bantuan',
                DB::raw("FORMAT(bast_tjsl.tanggal_bast, 'dd/MM/yyyy') as tanggal_bast"),
                'st.status as status',
                'bast_tjsl.created_at',
                'bast_tjsl.updated_at',
                'users.name as pic_pt_smi'
            );

        if (!in_array('tjsl-bast-change-pic', $permissions)) {
            $query->where(function ($q) use ($users_pic_id) {
                $q->where('bast_tjsl.users_pic_id', $users_pic_id)
                    ->orWhere('proposal_tjsl.financial_pic_id', $users_pic_id);
            });
        }

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('lembaga_penerima_bantuan_tjsl.nama', 'like', "%$search%")
                    ->orWhere('proposal_tjsl.tahun', 'like', "%$search%")
                    ->orWhere('proposal_tjsl.no_proposal', 'like', "%$search%")
                    ->orWhere('assessment_tjsl.nama_file', 'like', "%$search%")
                    ->orWhere('st.status', 'like', "%$search%")
                    ->orWhere(DB::raw("FORMAT(bast_tjsl.tanggal_bast, 'dd/MM/yyyy')"), 'like', "%$search%");
            });
        }

        if ($request->has('pic') && !empty($request->input('pic'))) {
            $query->where('bast_tjsl.users_pic_id', $request->input('pic'));
        }

        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('proposal_tjsl.tahun', $request->input('year'));
        }
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('bast_tjsl.updated_at', "DESC");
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

    public function create()
    {
        $currentYear = date('Y');
        $tahunPenerimaanBantuan = collect(range($currentYear - 5, $currentYear + 5))
            ->map(function ($year) {
                return [
                    'id' => $year,
                    'tahun_penerimaan_bantuan' => $year,
                ];
            })
            ->values();

        $curUser = Auth::user();
        $permissions = [];
        if ($curUser && $curUser->role && $curUser->role->permissions) {
            $permissions = $curUser->role->permissions->pluck('key')->toArray();
        }

        $proposals = ModelsProposal::with('lembagaPenerimaBantuan', 'assessment')
            ->whereHas('assessment', function ($query) {
                $query->whereHas('status', function ($q) {
                    $q->where('status', '!=', 'draft');
                });
            });

        if (!in_array('tjsl-bast-change-pic', $permissions)) {
            $proposals->where(function ($query) use ($curUser) {
                $query->where('users_pic_id', $curUser->id)
                    ->orWhere('financial_pic_id', $curUser->id);
            });
        }

        $proposals = $proposals->whereHas('spmPum', function ($q) {
                $q->whereHas('status', function ($qs) {
                    $qs->where('status', 'Selesai');
                });
            })
            ->whereDoesntHave('bast')
            ->get()
            ->map(function ($proposal) {
                return [
                    'id' => $proposal->id,
                    'name' => $proposal->no_proposal . ' - ' . ($proposal->lembagaPenerimaBantuan->nama ?? ''),
                    'beneficiary' => $proposal->lembagaPenerimaBantuan->nama ?? '',
                    'secondary_party' => $proposal->lembagaPenerimaBantuan->nama_pic ?? '',
                ];
            });

        return Inertia::render('TJSL/MasterData/BAST/Create', [
            'tahunPenerimaanBantuan' => $tahunPenerimaanBantuan,
            'proposals' => $proposals,
        ]);
    }

    public function store(Request $request)
    {
        if ($request->input('status') === 'Selesai') {
            $request->validate([
                'form.proposal_id' => 'required|exists:proposal_tjsl,id',
                'form.tanggal_bast' => 'required|date',
                'form.images' => 'required|array',
                'form.images.*' => 'file|mimes:pdf', // Adjust file types and size as needed
            ]);
        } else {
            $request->validate([
                'form.proposal_id' => 'required|exists:proposal_tjsl,id',
            ]);
        }
        // dd($request->all());
        $forms      = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input('status');

        $fileNames  = [];

        if (isset($fileData["images"]) || !empty($fileData["images"])) {
            foreach ($fileData["images"] as $key => $value) :
                $fileNames[] = fileUploadNameUnix($value->getClientOriginalName());
                $path = $value->storeAs('tjsl/uploads/bast', fileUploadNameUnix($value->getClientOriginalName()), 'public'); // Store in the public/sdgs directory
            endforeach;
        }

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            return redirect()->route("tjsl.bast.index")->with('error', 'Status not found!');
        }

        DB::beginTransaction();
        try {
            $bastTjsl = BastTjsl::create([
                'proposal_id' => $forms['proposal_id'],
                'tanggal_bast' => !empty($forms['tanggal_bast']) ? Carbon::parse($forms['tanggal_bast'])->format('Y-m-d') : null,
                'dokument' => !empty($fileNames) ? json_encode($fileNames) : null,
                'users_pic_id' => Auth::user()->id,
                'created_by' => Auth::user()->id,
                'updated_by' => Auth::user()->id,
                'status_id' => $status_id,
            ]);

            // Jika BAST langsung di-submit sebagai Selesai, update juga status proposal
            if ($status === 'Selesai' && !empty($forms['proposal_id'])) {
                $selesaiStatus = DB::table('status_tjsl')->where('status', 'Selesai')->first();
                if ($selesaiStatus) {
                    DB::table('proposal_tjsl')->where('id', $forms['proposal_id'])->update([
                        'status_proposal_id' => $selesaiStatus->id,
                        'updated_by'         => Auth::user()->id,
                        'updated_at'         => now(),
                    ]);
                }
            }

            DB::commit();
            $this->saveLog('bast_tjsl', $bastTjsl->id, "create new record status : " . ($status ?? ''), Auth::user()->id);

            return redirect()->route('tjsl.bast.index')->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error create BAST: ' . $e->getMessage());
            return redirect()->route("tjsl.bast.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.bast.index");
        }

        $details = BastTjsl::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment.tema',
            'status',
            'users'
        ])->where("id", $id)->first();

        if (empty($details)) {
            return redirect()->route("tjsl.bast.index");
        }

        // Decode dokument field
        $dokuments = [];
        if (!empty($details->dokument)) {
            $decoded = json_decode($details->dokument, true);
            if (is_array($decoded)) {
                $dokuments = $decoded;
            } elseif (!empty($decoded)) {
                $dokuments = [$decoded];
            }
        }
        $details->dokuments = $dokuments;

        $details->dokuments_assesment = [$details->proposal->assessment->nama_file ?? ''];

        // Create logs
        $this->auditCustomLog(BastTjsl::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/BAST/Detail", [
            "details" => $details
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.bast.index");
        }

        $bast = BastTjsl::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment.tema',
            'status',
            'users'
        ])->where('id', $id)->first();

        if (empty($bast)) {
            return redirect()->route("tjsl.bast.index");
        }

        $details = [
            'id' => $bast->id,
            'proposal_id' => $bast->proposal_id,
            'no_proposal' => $bast->proposal->no_proposal ?? '',
            'nama_lembaga_penerima_bantuan' => $bast->proposal->lembagaPenerimaBantuan->nama ?? '',
            'alamat_lembaga_penerima_bantuan' => $bast->proposal->lembagaPenerimaBantuan->alamat ?? '',
            'nama_file_assessment' => $bast->proposal->assessment->nama_file ?? '',
            'nilai_pencairan' => $bast->proposal->assessment->jumlah_bantuan_disetujui ?? 0,
            'nominal_yang_disetujui' => $bast->proposal->assessment->jumlah_bantuan_disetujui ?? 0,
            'tahun_penyaluran' => $bast->proposal->tahun ?? '',
            'tanggal_bast' => $bast->tanggal_bast ? Carbon::parse($bast->tanggal_bast)->format('Y-m-d') : '',
            'sektor_tjsl' => $bast->proposal->assessment->tema->tema ?? '',
            'program_kegiatan' => $bast->proposal->program_kegiatan ?? '',
            'pic_pt_smi' => $bast->users->name ?? '',
            'status' => $bast->status->status ?? '',
        ];

        // Decode dokument field
        if (!empty($bast->dokument)) {
            $decodedDokument = json_decode($bast->dokument, true);
            $details['dokument'] = is_array($decodedDokument) ? $decodedDokument : [];
        } else {
            $details['dokument'] = [];
        }

        // Tahun penyaluran (range -5/+5 dari tahun sekarang)
        $currentYear = date('Y');
        $tahunPenyaluran = collect(range($currentYear - 5, $currentYear + 5))
            ->map(function ($year) {
                return [
                    'id' => $year,
                    'tahun_penyaluran' => $year,
                ];
            })
            ->values();

        $proposals = collect([
            [
                'id' => $bast->proposal->id,
                'no_proposal' => $bast->proposal->no_proposal . ' - ' . ($bast->proposal->lembagaPenerimaBantuan->nama ?? 'Tidak Diketahui'),
            ]
        ]);

        return Inertia::render("TJSL/MasterData/BAST/Edit", [
            "details" => $details,
            "tahunPenyaluran" => $tahunPenyaluran,
            "proposals" => $proposals,
        ]);
    }

    public function update(Request $request)
    {
        // Validate the request data
        $request->validate([
            'form.proposal_id' => 'required|exists:proposal_tjsl,id',
            'form.tanggal_bast' => 'required|date',
            // 'form.images' => 'required|array',
            // 'form.images.*' => 'file|mimes:pdf', // Adjust file types and size as needed
        ]);

        $forms      = $request->input('form');
        $status     = $request->input('status');
        $id         = $request->input('id');

        $fileNames  = [];

        DB::beginTransaction();
        try {
            $bastTjsl = BastTjsl::findOrFail($id);

            if ($request->hasFile('form.images')) {
                // Hapus file lama jika ada
                $oldImages = json_decode($bastTjsl->dokument, true);
                if (is_array($oldImages)) {
                    foreach ($oldImages as $oldImage) {
                        $oldPath = storage_path('app/public/tjsl/uploads/bast/' . $oldImage);
                        if (file_exists($oldPath)) {
                            @unlink($oldPath);
                        }
                    }
                }
                // Simpan file baru
                foreach ($request->file('form.images') as $file) {
                    $fileNames[] = fileUploadNameUnix($file->getClientOriginalName());
                    $file->storeAs('tjsl/uploads/bast', fileUploadNameUnix($file->getClientOriginalName()), 'public');
                }
            } else {
                // If no new files are uploaded, keep the existing file names
                $fileNames = json_decode($bastTjsl->dokument, true) ?: [];
            }

            $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
            if ($status_tjsl) {
                $status_id = $status_tjsl->id;
            } else {
                return redirect()->route("tjsl.bast.index")->with('error', 'Status not found!');
            }

            $bastTjsl->update([
                'proposal_id' => $forms['proposal_id'],
                'tahun' => $forms['tahun_penyaluran'] ?? null,
                'tanggal_bast' => Carbon::parse($forms['tanggal_bast'])->format('Y-m-d'),
                'dokument' => json_encode($fileNames, JSON_UNESCAPED_UNICODE),
                'users_pic_id' => Auth::user()->id,
                'updated_by' => Auth::user()->id,
                'status_id' => $status_id,
            ]);

            // Jika BAST diupdate menjadi Selesai, update juga status proposal
            if ($status === 'Selesai' && !empty($forms['proposal_id'])) {
                $selesaiStatus = DB::table('status_tjsl')->where('status', 'Selesai')->first();
                if ($selesaiStatus) {
                    DB::table('proposal_tjsl')->where('id', $forms['proposal_id'])->update([
                        'status_proposal_id' => $selesaiStatus->id,
                        'updated_by'         => Auth::user()->id,
                        'updated_at'         => now(),
                    ]);
                }
            }

            $this->saveLog('bast_tjsl', $id, "update record : ", Auth::user()->id);

            DB::commit();
            return redirect()->route('tjsl.bast.index')->with('success', 'Data updated successfully!!');
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error updating BAST: ' . $e->getMessage());
            return redirect()->route("tjsl.bast.index")->with('error', 'Something went wrong!');
        }
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'bast_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function download($id)
    {
        // Find BAST data
        $bast = BastTjsl::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($bast)) {
            return redirect()->route("tjsl.bast.index")->with('error', 'Data not found!');
        }

        // Check if file exists
        $files = json_decode($bast->dokument);

        if (empty($files)) {
            return redirect()->route("tjsl.bast.index")->with('error', 'No file can be downloaded!');
        }

        foreach ($files as $file) {
            $fullPath = public_path('storage/tjsl/uploads/bast/' . $file);
            if (!file_exists($fullPath)) {
                $fileNotExist[] = $file;
            }
        }

        if (count($fileNotExist) === count($files)) {
            return redirect()->route("tjsl.bast.index")->with('error', 'No file can be downloaded!');
        }

        // Create a new zip file
        $zip = new \ZipArchive();
        $zipFileName = 'bast_tjsl_' . $bast->id . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, \ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.bast.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            $fullPath = public_path('storage/tjsl/uploads/bast/' . $file);
            if (file_exists($fullPath)) {
                $zip->addFile($fullPath, basename($fullPath));
            }
        }

        $zip->close();

        $this->saveLog('bast_tjsl', $id, "download dokumen BAST", $curUser->id);
        $this->auditCustomLog(BastTjsl::class, "Download", $id);

        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function editPic(Request $request, $id)
    {
        try {
            $request->validate([
                'users_pic_id' => 'required|exists:users,id',
            ]);

            $user = Auth::user();
            $bast = BastTjsl::find($id);
            $oldPicEmail = $bast->users;
            if (!$bast) {
                return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
            }

            $bast->users_pic_id = $request->input('users_pic_id');
            $bast->updated_at = Carbon::now();
            $bast->save();

            $picUser = User::find($request->input('users_pic_id'));
            $picName = $picUser ? $picUser->name : $request->input('users_pic_id');

            $newPic = $picUser;
            $sendNotification = new NotificationService();
            // send notificationFrom
            $sendNotification->sendPicChangedNotification(
                $oldPicEmail->email,
                $bast->proposal->no_proposal,
                $bast->proposal->lembagaPenerimaBantuan->nama,
                $bast->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPicEmail->name,
                $newPic->name,
                $oldPicEmail->name,
                "BAST"
            );

            // send notificationTo
            $sendNotification->sendPicChangedNotification(
                $newPic->email,
                $bast->proposal->no_proposal,
                $bast->proposal->lembagaPenerimaBantuan->nama,
                $bast->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPicEmail->name,
                $newPic->name,
                $newPic->name,
                "BAST"
            );

            $this->saveLog(
                'bast_tjsl',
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
            return redirect()->route("tjsl.bast.index");
        }

        $details = BastTjsl::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment',
            'status',
            'users'
        ])->where("id", $id)->first();

        if (empty($details)) {
            return redirect()->route("tjsl.bast.index");
        }

        // Decode dokument field
        $dokuments = [];
        if (!empty($details->dokument)) {
            $decoded = json_decode($details->dokument, true);
            if (is_array($decoded)) {
                $dokuments = $decoded;
            } elseif (!empty($decoded)) {
                $dokuments = [$decoded];
            }
        }
        $details->dokuments = $dokuments;

        $details->dokuments_assesment = [$details->proposal->assessment->nama_file ?? ''];

        // Create logs
        $this->auditCustomLog(BastTjsl::class, "Open Detail Tab", $id);

        // Kembalikan JSON, bukan Inertia
        return response()->json([
            'success' => true,
            'details' => $details
        ]);
    }

    public function destroy($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.surat-pernyataan.index");
        }

        DB::beginTransaction();
        try {
            $basr = BastTjsl::findOrFail($id);

            $basr->delete();
            DB::commit();
            return redirect()->route('tjsl.bast.index')->with('success', 'BAST berhasil dihapus.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function decision($id)
    {
        $bast = BastTjsl::with([
            'proposal.lembagaPenerimaBantuan',
            'status',
        ])->findOrFail($id);

        return Inertia::render('TJSL/MasterData/BAST/Approval', [
            'active' => 'bast',
            'bastData' => $bast,
            'options' => ['Approve', 'Feedback'],
            'id' => (int) $id,
        ]);
    }

    public function approval(Request $request, $id)
    {
        $bast = BastTjsl::findOrFail($id);
        $isApprove = $request->input('is_approve');

        $selesaiStatus = DB::table('status_tjsl')->where('status', 'Selesai')->first();
        $draftStatus   = DB::table('status_tjsl')->where('status', 'Draft')->first();
        $selesaiId     = $selesaiStatus ? $selesaiStatus->id : 4;
        $draftId       = $draftStatus   ? $draftStatus->id   : 2;

        DB::beginTransaction();
        try {
            if ($isApprove) {
                $bast->status_id = $selesaiId;
                $action = "approved";

                // Update Proposal status to Selesai
                if ($bast->proposal) {
                    $bast->proposal->update([
                        'status_proposal_id' => $selesaiId,
                        'updated_by' => Auth::user()->id,
                        'updated_at' => now(),
                    ]);
                }
            } else {
                $bast->status_id = $draftId;
                $action = "feedback";
            }

            $bast->updated_by = Auth::user()->id;
            $bast->updated_at = now();
            $bast->save();

            $status_tjsl = DB::table('status_tjsl')->where('id', $bast->status_id)->first();
            $this->saveLog('bast_tjsl', $bast->id, "record {$action} status : " . ($status_tjsl ? $status_tjsl->status : ''), Auth::user()->id);

            DB::commit();

            $label = $isApprove ? 'disetujui' : 'dikembalikan';
            return redirect()->route('tjsl.bast.index')->with('success', "Data BAST berhasil {$label}");
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error BAST approval: ' . $th->getMessage());
            return redirect()->route('tjsl.bast.index')->with('error', 'Something went wrong!');
        }
    }
}
