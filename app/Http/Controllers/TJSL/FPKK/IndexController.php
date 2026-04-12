<?php

namespace App\Http\Controllers\TJSL\FPKK;

use App\Domain\IAM\Models\User;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\FPKK;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\IAM\Enums\RoleList;
use App\Http\Controllers\Controller;
use App\Services\NotificationService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;
use Illuminate\Support\Facades\File;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function index(Request $request)
    {
        return Inertia::render('TJSL/MasterData/FPKK/Index', [
            'active' => 'fpkk',
        ]);
    }

    public function list(Request $request)
    {
        $curUser = Auth::user();

        // Always ensure $permission is a collection
        $permission = collect();
        if (!empty($curUser) && !empty($curUser->role) && !empty($curUser->role->permissions)) {
            $permission = $curUser->role->permissions->pluck('key');
        }

        $query = FPKK::query()
            ->leftJoin('proposal_tjsl as proposal', 'fpkk_tjsl.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('assessment_tjsl as assessment', 'proposal.id', '=', 'assessment.proposal_id')
            ->leftJoin('status_tjsl as st', 'fpkk_tjsl.status_id', '=', 'st.id')
            ->leftJoin('users as pic_smi', 'fpkk_tjsl.users_pic_id', '=', 'pic_smi.id')
            ->select(
                'fpkk_tjsl.id',
                'proposal.no_proposal',
                'proposal.tahun',
                'lembaga.nama as nama_lembaga_penerima_bantuan',
                'assessment.jumlah_bantuan_disetujui as nilai_pencairan',
                'fpkk_tjsl.nomor_fpkk',
                'fpkk_tjsl.tanggal',
                'st.status as status',
                'pic_smi.name as pic_pt_smi',
            );


        if (!$permission->contains('tjsl-fpkk-change-pic')) {
            $query->where(function($q) use ($curUser) {
                $q->where('fpkk_tjsl.users_pic_id', $curUser->id)
                  ->orWhere('proposal.financial_pic_id', $curUser->id);
            });
        }

        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('proposal.tahun', 'like', '%' . $search . '%')
                    ->orWhere('proposal.no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('lembaga.nama', 'like', '%' . $search . '%')
                    ->orWhere('assessment.jumlah_bantuan_disetujui', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(fpkk_tjsl.tanggal, 'dd/MM/yyyy')"), 'like', "%$search%")
                    ->orWhere('pic_smi.name', 'like', '%' . $search . '%');
            });
        }
        // Filter by PIC
        if ($request->has('pic') && !empty($request->input('pic'))) {
            $query->where('fpkk_tjsl.users_pic_id', $request->input('pic'));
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
            $query->orderBy('fpkk_tjsl.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function detail(Request $request, $id)
    {
        $fpkk = FPKK::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment.users',
            'status',
            'usersPic',
            'termins', // <-- add this to eager load termin details
        ])->findOrFail($id);

        // Prepare detail data for frontend
        $details = [
            'id' => $fpkk->id,
            'tahun' => optional($fpkk->proposal)->tahun ?? '-',
            'no_proposal' => optional($fpkk->proposal)->no_proposal ?? '-',
            'nama_file_assessment' => optional($fpkk->proposal->assessment)->nama_file ?? '-',
            'nama_lembaga' => optional($fpkk->proposal->lembagaPenerimaBantuan)->nama ?? '-',
            'nilai_pencairan' => optional($fpkk->proposal->assessment)->jumlah_bantuan_disetujui ?? '-',
            'termin' => optional($fpkk->proposal->assessment)->termin_pencairan ?? '-',
            'nomor_fpkk' => $fpkk->nomor_fpkk,
            'tanggal_fpkk' => $fpkk->tanggal ? \Carbon\Carbon::parse($fpkk->tanggal)->format('d-m-Y') : '-',
            'nama_kegiatan' => $fpkk->nama_kegiatan,
            'pic_pt_smi' => optional($fpkk->usersPic)->name ?? '-',
            'file_fpkk' => implode(', ', json_decode($fpkk->dokument, true)) ?? "-",
            'status' => optional($fpkk->status)->status ?? '-',
        ];

        // Prepare termin detail data for TableDetail
        $termin_detail = [];
        if ($fpkk->termins && $fpkk->termins->count() > 0) {
            $termin_detail = $fpkk->termins->map(function ($item, $idx) {
                // Convert tanggal (Y-m-d) to Y-m for frontend
                $monthYear = '';
                if (!empty($item->tanggal)) {
                    $dt = \Carbon\Carbon::parse($item->tanggal);
                    $monthYear = $dt->format('Y-m');
                }
                return [
                    'id' => $idx + 1,
                    'tanggal_termin' => $monthYear,
                    'nominal' => $item->nominal,
                ];
            })->toArray();
        }

        return Inertia::render("TJSL/MasterData/FPKK/Detail", [
            "active" => "fpkk",
            "details" => $details,
            "termin_detail" => $termin_detail,
        ]);
    }

    public function create()
    {
        $curUser = Auth::user();
        $permission = collect();
        if (!empty($curUser) && !empty($curUser->role) && !empty($curUser->role->permissions)) {
            $permission = $curUser->role->permissions->pluck('key');
        }

        // Get Proposal that has assessment (status_id = 4), and has not been used by other FPKK
        // Use chunking and select only necessary fields to optimize performance for large datasets
        $proposalOptions = [];

        $query = Proposal::with([
            'lembagaPenerimaBantuan',
            'assessment',
            'suratPernyataan',
        ]);

        if (!$permission->contains('tjsl-fpkk-change-pic')) {
            $query->where(function ($query) use ($curUser) {
                $query->whereHas('suratPernyataan', function ($q) use ($curUser) {
                    $q->where('users_pic_id', $curUser->id);
                })->orWhere('financial_pic_id', $curUser->id);
            });
        }

        $query->whereHas('assessment', function ($query) {
            $query->where('status_id', 4);
        })
            ->whereHas('suratPernyataan', function ($query) {
                $query->where('status_id', 4)
                    ->where(function ($q) {
                        // If PKS exists, its status_id must be 4
                        $q->whereDoesntHave('perjanjianKerjaSama')
                            ->orWhereHas('perjanjianKerjaSama', function ($pks) {
                                $pks->where('status_id', 4);
                            });
                    });
            })
            ->whereDoesntHave('fpkk')
            ->select('id', 'no_proposal', 'lembaga_penerima_bantuan_id', 'tahun')
            ->chunk(1000, function ($proposals) use (&$proposalOptions) {
                foreach ($proposals as $proposal) {

                    $namaLembaga = $proposal->lembagaPenerimaBantuan ? $proposal->lembagaPenerimaBantuan->nama : '';

                    $namaPIC = $proposal->suratPernyataan->perjanjianKerjaSama->users_pic->name ?? $proposal->suratPernyataan->users->name ?? '-';
                    $picId = $proposal->suratPernyataan->perjanjianKerjaSama->users_pic_id ?? $proposal->suratPernyataan->users_pic_id ?? '-';

                    $proposalOptions[] = [
                        'label' => $proposal->no_proposal . ' | ' . $namaLembaga,
                        'value' => $proposal->id,
                        'data_tahun' => $proposal->tahun ?? null,
                        'data_nama_assessment' => $proposal->assessment->nama_file ?? '-',
                        'data_nama_lembaga' => $namaLembaga,
                        'data_nilai_pencairan' => $proposal->assessment ? $proposal->assessment->jumlah_bantuan_disetujui : null,
                        'data_termin' => $proposal->assessment ? $proposal->assessment->termin_pencairan : null,
                        'data_pic_name' => $namaPIC,
                        // Get users_pic_id from PKS if exists, else from Surat Pernyataan
                        'data_pic_id' => $picId,
                    ];
                }
            });

        return Inertia::render('TJSL/MasterData/FPKK/Create', [
            'active' => 'fpkk',
            'proposals' => $proposalOptions, // <-- pass proposals to page
        ]);
    }

    public function edit($id)
    {
        // Find the FPKK to edit
        $fpkk = FPKK::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment',
            'proposal.suratPernyataan',
        ])->findOrFail($id);

        // Prepare initial form data for the frontend
        $formFPKK = [
            'proposal_id' => $fpkk->proposal_id,
            'users_pic_id' => $fpkk->users_pic_id,
            'tahun' => optional($fpkk->proposal)->tahun ?? '',
            'nama_lembaga_penerima_bantuan' => optional($fpkk->proposal->lembagaPenerimaBantuan)->nama ?? '',
            'no_proposal' => optional($fpkk->proposal)->no_proposal ?? '',
            'nama_file_assessment' => optional($fpkk->proposal->assessment)->nama ?? '',
            'tanggal_fpkk' => $fpkk->tanggal,
            'nama_kegiatan' => $fpkk->nama_kegiatan,
            'nama_pic' => $fpkk->usersPic->name ?? '-',
            'dokument' => $fpkk->dokument, // File input is handled on frontend
            'nilai_pencairan' => optional($fpkk->proposal->assessment)->jumlah_bantuan_disetujui ?? '',
            'termin_pencairan' => optional($fpkk->proposal->assessment)->termin_pencairan ?? '',
            'nomor_fpkk' => $fpkk->nomor_fpkk,
            'id' => $fpkk->id,
        ];

        // Prepare termin detail data for TableDetail
        $terminData = [];
        if ($fpkk->termins && $fpkk->termins->count() > 0) {
            $terminData = $fpkk->termins->map(function ($item, $idx) {
                // Format tanggal_termin as "Y-m" for month picker
                $monthYear = '';
                if (!empty($item->tanggal)) {
                    $dt = \Carbon\Carbon::parse($item->tanggal);
                    $monthYear = $dt->format('Y-m');
                }
                return [
                    'id' => $idx + 1,
                    'tanggal_termin' => $monthYear,
                    'nominal' => $item->nominal,
                    'uid' => $item->id, // Use the actual DB id for editing
                    'disabled' => ($item->kwitansi || $item->invoice) ? true : false, // Disable if kwitansi or invoice exists
                ];
            })->toArray();
        }

        return Inertia::render('TJSL/MasterData/FPKK/Edit', [
            'active' => 'fpkk',
            'proposals' => [],
            'formFPKK' => $formFPKK,
            'terminData' => $terminData,
        ]);
    }

    public function store(Request $request)
    {
        $formData = $request->input('form');
        $fileData = $request->file('form');
        $status = $request->input("status");
        $terminData = $request->input("terminData", []);
        $curUser = Auth::user();
        $statusString = StatusTJSL::find($status);
        $fileName = [];

        if (empty($formData)) {
            return back()->with('error', 'Form data is required.');
        }

        // Handle file upload
        if (!empty($fileData) && isset($fileData['dokument'])) {
            $file = $fileData['dokument'][0];
            // Use helper function to generate unix file name
            $newFileName = fileUploadNameUnix($file->getClientOriginalName());
            $fileName[] = $newFileName;
            $file->storeAs('tjsl/uploads/fpkk', $newFileName, 'public');
        }

        $save_data = [
            'proposal_id' => $formData['proposal_id'],
            'tahun' => $formData['tahun'],
            'nama_lembaga_penerima_bantuan' => $formData['nama_lembaga_penerima_bantuan'],
            'no_proposal' => $formData['no_proposal'],
            'nama_file_assessment' => $formData['nama_file_assessment'],
            'tanggal' => Carbon::parse($formData['tanggal_fpkk'])->format('Y-m-d'),
            'nama_kegiatan' => $formData['nama_kegiatan'],
            'nama_pic' => $formData['nama_pic'],
            'nilai_pencairan' => $formData['nilai_pencairan'],
            'termin_pencairan' => $formData['termin_pencairan'],
            'nomor_fpkk' => $formData['nomor_fpkk'],
            'users_pic_id' => $formData['users_pic_id'],
            'financial_pic_id' => \App\Domain\TJSL\MasterData\Models\Proposal::find($formData['proposal_id'])->financial_pic_id ?? null,
            'dokument' => json_encode($fileName),
            'status_id' => $status,
            'created_by' => $curUser->id,
            'updated_by' => $curUser->id,
            'created_at' => now(),
            'updated_at' => now(),
        ];

        DB::beginTransaction();
        try {
            // Save FPKK
            $fpkk = FPKK::create($save_data);

            // Save termin detail if provided
            if (is_array($terminData) && count($terminData) > 0) {
                foreach ($terminData as $row) {
                    // $row['tanggal_termin'] is "YYYY-MM"
                    $tanggal = null;
                    if (!empty($row['tanggal_termin'])) {
                        $dt = \Carbon\Carbon::createFromFormat('Y-m', $row['tanggal_termin'])->endOfMonth();
                        $tanggal = $dt->format('Y-m-d');
                    }
                    $fpkk->termins()->create([
                        'fpkk_id' => $fpkk->id,
                        'tanggal' => $tanggal,
                        'nominal' => $row['nominal'],
                        'created_by' => $curUser->id,
                        'updated_by' => $curUser->id,
                    ]);
                }
            }

            $this->saveLog('fpkk_tjsl', $fpkk->id, "create new record status : " . $statusString->status, $curUser->id);

            DB::commit();
            return redirect()->route('tjsl.fpkk.index')->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error create FPKK: ' . $th->getMessage());

            return redirect()->route("tjsl.fpkk.index")->with('error', 'Something went wrong!');
        }
    }

    public function update(Request $request)
    {
        $formData = $request->input('form');
        $fileData = $request->file('form');
        $status = $request->input("status");
        $terminData = $request->input("terminData", []);
        $curUser = Auth::user();
        $statusString = StatusTJSL::find($status);
        $fileName = [];

        if (empty($formData) || empty($formData['id'])) {
            return back()->with('error', 'Form data or ID is required.');
        }

        $fpkk = FPKK::findOrFail($formData['id']);

        // Handle file upload if new file is provided
        if (!empty($fileData) && isset($fileData['dokument'])) {
            $file = $fileData['dokument'][0];
            // Use helper function to generate unix file name (same as store)
            $newFileName = fileUploadNameUnix($file->getClientOriginalName());
            $fileName[] = $newFileName;
            $file->storeAs('tjsl/uploads/fpkk', $newFileName, 'public');
        }

        $update_data = [
            'proposal_id' => $formData['proposal_id'] ?? $fpkk->proposal_id,
            'tahun' => $formData['tahun'] ?? $fpkk->tahun,
            'nama_lembaga_penerima_bantuan' => $formData['nama_lembaga_penerima_bantuan'] ?? $fpkk->nama_lembaga_penerima_bantuan,
            'no_proposal' => $formData['no_proposal'] ?? $fpkk->no_proposal,
            'nama_file_assessment' => $formData['nama_file_assessment'] ?? $fpkk->nama_file_assessment,
            'tanggal' => isset($formData['tanggal_fpkk']) ? \Carbon\Carbon::parse($formData['tanggal_fpkk'])->format('Y-m-d') : $fpkk->tanggal,
            'nama_kegiatan' => $formData['nama_kegiatan'] ?? $fpkk->nama_kegiatan,
            'nama_pic' => $formData['nama_pic'] ?? $fpkk->nama_pic,
            'nilai_pencairan' => $formData['nilai_pencairan'] ?? $fpkk->nilai_pencairan,
            'termin_pencairan' => $formData['termin_pencairan'] ?? $fpkk->termin_pencairan,
            'nomor_fpkk' => $formData['nomor_fpkk'] ?? $fpkk->nomor_fpkk,
            'users_pic_id' => $formData['users_pic_id'] ?? $fpkk->users_pic_id,
            'financial_pic_id' => \App\Domain\TJSL\MasterData\Models\Proposal::find($formData['proposal_id'] ?? $fpkk->proposal_id)->financial_pic_id ?? $fpkk->financial_pic_id,
            'status_id' => $status,
            'updated_by' => $curUser->id,
            'updated_at' => now(),
        ];

        // If Filename is provided, add it to update data
        if (!empty($fileName)) :
            $update_data['dokument'] = json_encode($fileName);
        endif;

        DB::beginTransaction();

        try {
            // Update FPKK
            $fpkk->update($update_data);

            // Efficiently update termin detail: update existing by primary key, add new if needed, do not delete
            if (is_array($terminData) && count($terminData) > 0) {
                // Collect all provided termin IDs for batch lookup
                $providedIds = collect($terminData)->pluck('uid')->filter()->all();

                // Fetch all existing termins for this FPKK in one query
                $existingTermins = $fpkk->termins()
                    ->whereIn('id', $providedIds)
                    ->get()
                    ->keyBy('id');

                $now = now();

                foreach ($terminData as $row) {
                    $tanggal = null;
                    if (!empty($row['tanggal_termin'])) {
                        $dt = \Carbon\Carbon::createFromFormat('Y-m', $row['tanggal_termin'])->endOfMonth();
                        $tanggal = $dt->format('Y-m-d');
                    }
                    $rowId = $row['uid'] ?? null;

                    if ($rowId && isset($existingTermins[$rowId])) :
                        // Update existing
                        $termin = $existingTermins[$rowId];
                        $termin->tanggal = $tanggal;
                        $termin->nominal = $row['nominal'];
                        $termin->updated_by = $curUser->id;
                        $termin->updated_at = $now;
                        $termin->save();
                    endif;
                }
            }

            $this->saveLog('fpkk_tjsl', $fpkk->id, "update record status : " . ($statusString ? $statusString->status : ''), $curUser->id);

            DB::commit();

            return redirect()->route('tjsl.fpkk.index')->with('success', 'Data updated successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error update FPKK: ' . $th->getMessage());

            return redirect()->route("tjsl.fpkk.index")->with('error', 'Something went wrong!');
        }
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'fpkk_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function download($id)
    {
        $fpkk = FPKK::findOrFail($id);

        if (empty($fpkk) || empty($fpkk->dokument)) {
            return redirect()->route("tjsl.fpkk.detail", ['id' => $id])->with('error', 'No file can be downloaded!');
        }

        // Decode the JSON file names
        $fileNames = json_decode($fpkk->dokument, true);

        if (empty($fileNames) || !is_array($fileNames) || count($fileNames) === 0) {
            return redirect()->route("tjsl.fpkk.detail", ['id' => $id])->with('error', 'No file can be downloaded!');
        }

        // Assuming you want to download the first file in the list
        $fpkk->dokument = $fileNames[0];

        $filePath = public_path('storage/tjsl/uploads/fpkk/' . $fpkk->dokument);


        if (!File::exists($filePath)) {
            return redirect()->route("tjsl.fpkk.detail", ['id' => $id])->with('error', 'File not found!');
        }

        return response()->download($filePath, $fpkk->dokument);
    }

    public function delete($id)
    {
        $fpkk = FPKK::findOrFail($id);

        if (!$fpkk) return;

        DB::beginTransaction();
        try {

            // Delete Proposal
            $fpkk->delete();

            // Delete approval tjsl
            $fpkk->termins()->delete();

            // Delete log
            $this->deleteLog('fpkk_tjsl', $id);

            $this->deleteLogPic(4, $id);

            DB::commit();

            return true;
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error deleting FPKK : ' . $e->getMessage());
            return false;
        }
    }

    public function editPic(Request $request, $id)
    {

        $request->validate([
            'users_pic_id' => 'required|exists:users,id',
        ]);

        $user = Auth::user();
        $fpkk = FPKK::find($id);
        $oldPic = 0;

        if (!$fpkk) {
            return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
        }

        $oldPic = $fpkk->users_pic_id;
        $oldPicMail = $fpkk->usersPic;

        DB::beginTransaction();

        try {
            $fpkk->users_pic_id = $request->input('users_pic_id');
            $fpkk->updated_at = Carbon::now();
            $fpkk->save();

            $picUser = User::find($request->input('users_pic_id'));
            $picName = $picUser ? $picUser->name : $request->input('users_pic_id');

            $newPic = $picUser;

            $sendNotification = new NotificationService();

            // send notificationFrom
            $sendNotification->sendPicChangedNotification(
                $oldPicMail->email,
                $fpkk->proposal->no_proposal,
                $fpkk->proposal->lembagaPenerimaBantuan->nama,
                $fpkk->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPicMail->name,
                $newPic->name,
                $oldPicMail->name,
                "FPKK"
            );

            // send notificationTo
            $sendNotification->sendPicChangedNotification(
                $newPic->email,
                $fpkk->proposal->no_proposal,
                $fpkk->proposal->lembagaPenerimaBantuan->nama,
                $fpkk->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPicMail->name,
                $newPic->name,
                $newPic->name,
                "FPKK"
            );

            $this->saveLog(
                'fpkk_tjsl',
                $id,
                "update user pic to: " . $picName,
                $user ? $user->id : null
            );

            $this->saveLogPic(4, $id, $oldPic, $fpkk->users_pic_id, $user ? $user->id : null);

            DB::commit();

            return response()->json(['success' => true, 'message' => 'PIC berhasil diupdate.']);
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error updating users_pic_id: ' . $th->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to update PIC.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    public function decision($id)
    {
        $fpkk = FPKK::with([
            'proposal.lembagaPenerimaBantuan',
            'status',
        ])->findOrFail($id);

        return Inertia::render('TJSL/MasterData/FPKK/Approval', [
            'active' => 'fpkk',
            'fpkkData' => $fpkk,
            'options' => ['Approve', 'Feedback'],
            'id' => (int) $id,
        ]);
    }

    public function approval(Request $request, $id)
    {
        $fpkk = FPKK::findOrFail($id);
        $isApprove = $request->input('is_approve');

        DB::beginTransaction();
        try {
            if ($isApprove) {
                $fpkk->status_id = 4; // Selesai
                $action = "approved";
            } else {
                $fpkk->status_id = 2; // Draft/Feedback
                $action = "feedback";
            }

            $fpkk->updated_by = Auth::user()->id;
            $fpkk->updated_at = now();
            $fpkk->save();

            $statusString = StatusTJSL::find($fpkk->status_id);
            $this->saveLog('fpkk_tjsl', $fpkk->id, "record {$action} status : " . ($statusString ? $statusString->status : ''), Auth::user()->id);

            DB::commit();

            $label = $isApprove ? 'disetujui' : 'dikembalikan';
            return redirect()->route('tjsl.fpkk.index')->with('success', "Data FPKK berhasil {$label}");
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error FPKK approval: ' . $th->getMessage());
            return redirect()->route('tjsl.fpkk.index')->with('error', 'Something went wrong!');
        }
    }
}
