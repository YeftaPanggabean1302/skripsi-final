<?php

namespace App\Http\Controllers\TJSL\SPM_PUM;

use App\Domain\IAM\Models\User as ModelsUser;
use App\Domain\TJSL\MasterData\Models\Spm_Pum;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\FPKK;
use App\Domain\TJSL\MasterData\Models\FPKKTermin;
use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\MasterData\Models\AnggaranTjsl;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use App\Services\NotificationService;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function index()
    {
        return Inertia::render('TJSL/MasterData/SPM_PUM/Index');
    }

    public function list(Request $request)
    {
        $curUser = Auth::user();

        $permission = collect();
        if (!empty($curUser) && !empty($curUser->role) && !empty($curUser->role->permissions)) {
            $permission = $curUser->role->permissions->pluck('key');
        }

        $query = Spm_Pum::query()
            ->leftJoin('proposal_tjsl as proposal', 'spm_pum_tjsl.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('assessment_tjsl as assessment', 'proposal.id', '=', 'assessment.proposal_id')
            ->leftJoin('status_tjsl as st', 'spm_pum_tjsl.status_id', '=', 'st.id')
            ->leftJoin('users as pic_smi', 'spm_pum_tjsl.users_pic_id', '=', 'pic_smi.id')
            ->leftJoin('tema_tjsl as sektor', 'proposal.tema_id', '=', 'sektor.id')
            ->select(
                'spm_pum_tjsl.id',
                'proposal.tahun',
                'proposal.no_proposal as nomor_proposal',
                'lembaga.nama as nama_lembaga_penerima_bantuan',
                'sektor.tema as sektor_tjsl',
                'assessment.jumlah_bantuan_disetujui as nilai_pencairan',
                'assessment.termin_pencairan as termin',
                DB::raw("(
                        SELECT COUNT(*)
                        FROM fpkk_termin_tjsl AS ft
                        JOIN fpkk_tjsl AS f ON f.id = ft.fpkk_id
                        WHERE f.proposal_id = proposal.id
                        AND (ft.kwitansi IS NOT NULL OR ft.invoice IS NOT NULL)
                    ) as termin_uploaded"),
                'st.status as status',
                'pic_smi.name as pic_pt_smi',
            );


        if (!$permission->contains('tjsl-spmpum-change-pic')) {
            $query->where(function($q) use ($curUser) {
                $q->where('spm_pum_tjsl.users_pic_id', $curUser->id)
                  ->orWhere('proposal.financial_pic_id', $curUser->id);
            });
        }

        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('proposal.tahun', 'like', '%' . $search . '%')
                    ->orWhere('proposal.no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('lembaga.nama', 'like', '%' . $search . '%')
                    ->orWhere('sektor.tema', 'like', '%' . $search . '%')
                    ->orWhere('assessment.termin_pencairan', 'like', '%' . $search . '%')
                    ->orWhere('assessment.jumlah_bantuan_disetujui', 'like', '%' . $search . '%')
                    ->orWhere('pic_smi.name', 'like', '%' . $search . '%');
            });
        }

        if ($request->has('pic') && !empty($request->input('pic'))) {
            $query->where('spm_pum_tjsl.users_pic_id', $request->input('pic'));
        }

        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('proposal.tahun', $request->input('year'));
        }

        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('spm_pum_tjsl.updated_at', "DESC");
        }

        // If Custom Filter Exist
        if ($request->has('custom') && !empty($request->input('custom'))) {
            $custom = $request->input('custom');
            $query->where(function ($q) use ($custom) {
                $q->where('status', $custom);
            });
        }

        $data = $query->paginate($request->get('per_page', 10));

        $data->getCollection()->transform(function ($item) {
            $item->termin = $item->termin_uploaded . '/' . $item->termin;
            unset($item->termin_uploaded);
            return $item;
        });

        return ['data' => $data];
    }

    public function create()
    {
        $usedProposalIds = Spm_Pum::pluck('proposal_id')->toArray();

        $fpkk = FPKK::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment.users',
            'status',
            'usersPic',
            'termins', // <-- add this to eager load termin details
        ])->first();

        $proposalOptions = [];

        $curUser = Auth::user();
        $permission = collect();
        if (!empty($curUser) && !empty($curUser->role) && !empty($curUser->role->permissions)) {
            $permission = $curUser->role->permissions->pluck('key');
        }

        $query = Proposal::with([
            'lembagaPenerimaBantuan',
            'assessment',
            'suratPernyataan',
            'fpkk',
            'tema',
            'users'
        ]);

        if (!$permission->contains('tjsl-spmpum-change-pic')) {
            $query->where(function ($query) use ($curUser) {
                $query->whereHas('assessment', function ($q) use ($curUser) {
                    $q->where('users_pic_id', $curUser->id);
                })->orWhere('financial_pic_id', $curUser->id);
            });
        }

        $query->whereHas('fpkk', function ($query) {
            $query->where('status_id', 4);
        })
            ->whereNotIn('id', $usedProposalIds)
            ->select('id', 'no_proposal', 'lembaga_penerima_bantuan_id', 'tahun', 'program_kegiatan', 'tema_id', 'users_pic_id')
            ->chunk(1000, function ($proposals) use (&$proposalOptions) {
                foreach ($proposals as $proposal) {
                    $data_termin_detail = [];
                    if ($proposal->fpkk && $proposal->fpkk->termins && $proposal->fpkk->termins->count() > 0) {
                        $data_termin_detail = $proposal->fpkk->termins->map(function ($item, $idx) {
                            return [
                                'id' => $idx + 1,
                                'uid' => $item->id,
                                'tanggal_termin' => $item->tanggal,
                                'nominal' => $item->nominal,
                                'kwitansi' => null,
                                'invoice' => null,
                            ];
                        })->toArray();
                    }

                    $namaLembaga = $proposal->lembagaPenerimaBantuan ? $proposal->lembagaPenerimaBantuan->nama : '';

                    $namaPIC = $proposal->fpkk && $proposal->fpkk->usersPic ? $proposal->fpkk->usersPic->name : '-';
                    $picId = $proposal->fpkk->users_pic_id ?? null;
                    $proposalOptions[] = [
                        'label' => $proposal->no_proposal . ' | ' . $namaLembaga,
                        'value' => $proposal->id,
                        'data_tahun' => $proposal->tahun ?? null,
                        'data_nama_assessment' => $proposal->assessment->nama_file ?? '-',
                        'data_nama_lembaga' => $namaLembaga,
                        'data_program_kegiatan' => $proposal->program_kegiatan ?? '-',
                        'data_nilai_pencairan' => $proposal->assessment ? $proposal->assessment->jumlah_bantuan_disetujui : null,
                        'data_termin' => $proposal->assessment ? $proposal->assessment->termin_pencairan : null,
                        'data_sektor_tjsl' => $proposal->tema ? $proposal->tema->tema : '-',
                        'data_pic_name' => $namaPIC,
                        'data_pic_id' => $picId,
                        'data_termin_detail' => $data_termin_detail,

                    ];
                }
            });

        return Inertia::render('TJSL/MasterData/SPM_PUM/Create', [
            'active' => 'fpkk',
            'proposals' => $proposalOptions,
        ]);
    }

    public function store(Request $request)
    {
        $formData = $request->input('form');
        $status = $request->input("status");
        $terminData = $request->input("terminData", []);

        $curUser = Auth::user();
        $statusString = StatusTJSL::find($status);

        if (empty($formData)) {
            return back()->with('error', 'Form data is required.');
        }

        $save_data = [
            'proposal_id' => $formData['proposal_id'],
            'no_proposal' => $formData['no_proposal'],
            'users_pic_id' => $formData['users_pic_id'],
            'financial_pic_id' => \App\Domain\TJSL\MasterData\Models\Proposal::find($formData['proposal_id'])->financial_pic_id ?? null,
            'status_id' => $status,
            'created_by' => $curUser->id,
            'updated_by' => $curUser->id,
            'created_at' => now(),
            'updated_at' => now(),
        ];

        DB::beginTransaction();
        try {
            // Save SPM/PUM
            $spm_pum = Spm_Pum::create($save_data);
            $proposal = Proposal::with('fpkk')->findOrFail($formData['proposal_id']);
            $anggaran = AnggaranTjsl::where('tahun', $proposal->assessment->tahun_penyaluran)
                ->first();

            $total_realisasi = 0;

            $fpkk_id = $proposal->fpkk->id ?? null;

            if (!$proposal->fpkk) {
                DB::rollBack();
                return back()->with('error', 'FPKK tidak ditemukan untuk proposal ini.');
            }
            // Save termin detail if provided
            if (is_array($terminData) && count($terminData) > 0 && $fpkk_id) {
                $providedIds = collect($terminData)->pluck('uid')->filter()->all();
                $existingTermins = FPKKTermin::where('fpkk_id', $fpkk_id)
                    ->whereIn('id', $providedIds)
                    ->get()
                    ->keyBy('id');

                $now = now();

                foreach ($terminData as $i => $row) {
                    $tanggal = $row['tanggal_termin'] ?? null;
                    $rowId = $row['uid'] ?? null;

                    $kwitansiFile = $request->file("terminData.$i.kwitansi");
                    $invoiceFile = $request->file("terminData.$i.invoice");

                    $kwitansiName = $row['kwitansi'] ?? null;
                    $invoiceName = $row['invoice'] ?? null;

                    if ($kwitansiFile) {
                        $originalName = fileUploadNameUnix(pathinfo($kwitansiFile->getClientOriginalName(), PATHINFO_FILENAME));
                        $extension = $kwitansiFile->getClientOriginalExtension();
                        $uniqueKwitansiName = $originalName . '_' . ($i + 1) . '.' . $extension;
                        $kwitansiFile->storeAs('tjsl/uploads/spm_pum/kwitansi', $uniqueKwitansiName, 'public');
                        $kwitansiName = $uniqueKwitansiName; // Save the unique name to DB

                        $total_realisasi += $row['nominal'];

                        // Save totalRealisasi to Anggaran
                        if ($status == 4 || $status == 3) :
                            $this->calculateRealisasi($anggaran, $row['nominal'], $proposal->assessment->tema_id, $proposal->assessment->tahun_penyaluran);
                        endif;
                    }

                    if ($invoiceFile) {
                        $originalName = fileUploadNameUnix(pathinfo($invoiceFile->getClientOriginalName(), PATHINFO_FILENAME));
                        $extension = $invoiceFile->getClientOriginalExtension();
                        $uniqueInvoiceName = $originalName . '_' . ($i + 1) . '.' . $extension;
                        $invoiceFile->storeAs('tjsl/uploads/spm_pum/invoice', $uniqueInvoiceName, 'public');
                        $invoiceName = $uniqueInvoiceName;
                    }

                    if ($rowId && isset($existingTermins[$rowId])) {
                        $termin = $existingTermins[$rowId];
                        $termin->tanggal = $tanggal;
                        $termin->nominal = $row['nominal'];
                        if ($kwitansiName) $termin->kwitansi = $kwitansiName;
                        if ($invoiceName) $termin->invoice = $invoiceName;
                        $termin->updated_by = $curUser->id;
                        $termin->updated_at = $now;
                        $termin->save();
                    }
                }
            }

            // Save log
            $this->saveLog('spm_pum_tjsl', $spm_pum->id, "create new record status : " . $statusString->status, $curUser->id);

            // Update total_realisasi
            $anggaran->update([
                'total_realisasi' => $anggaran->total_realisasi + $total_realisasi,
                'updated_at' => now(),
                'updated_by' => $curUser->id,
            ]);

            DB::commit();
            return redirect()->route('tjsl.spm_pum.index')->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error create SPUM/PUM: ' . $th->getMessage());

            return redirect()->route("tjsl.spm_pum.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail(Request $request, $id)
    {
        $spm_pum = Spm_Pum::with([
            'proposal',
            'proposal.fpkk.termins',
            'proposal.assessment',
            'proposal.assessment.users',
            'proposal.tema',
            'status',
            'usersPic',
        ])->findOrFail($id);

        // Prepare detail data for frontend
        $details = [
            'id' => $spm_pum->id,
            'tahun' => optional($spm_pum->proposal)->tahun ?? '-',
            'no_proposal' => optional($spm_pum->proposal)->no_proposal ?? '-',
            'nama_file_assessment' => optional($spm_pum->proposal->assessment)->nama_file ?? '-',
            'nilai_pencairan' => optional($spm_pum->proposal->assessment)->jumlah_bantuan_disetujui ?? '-',
            'termin' => optional($spm_pum->proposal->assessment)->termin_pencairan ?? '-',
            'sektor_tjsl' => optional($spm_pum->proposal->tema)->tema ?? '-',
            'program_kegiatan' => $spm_pum->proposal->program_kegiatan ?? '-',
            'pic_pt_smi' => optional($spm_pum->usersPic)->name ?? '-',
            'status' => optional($spm_pum->status)->status ?? '-',
        ];

        // Prepare termin detail data for TableDetail
        $termin_detail = [];
        if (
            $spm_pum->proposal &&
            $spm_pum->proposal->fpkk &&
            $spm_pum->proposal->fpkk->termins &&
            $spm_pum->proposal->fpkk->termins->count() > 0
        ) {
            $termin_detail = $spm_pum->proposal->fpkk->termins->map(function ($item, $idx) {
                return [
                    'id' => $idx + 1,
                    'tanggal_termin' => $item->tanggal,
                    'nominal' => $item->nominal,
                    'kwitansi' => $item->kwitansi,
                    'invoice' => $item->invoice ?? null,
                ];
            })->toArray();
        }
        return Inertia::render("TJSL/MasterData/SPM_PUM/Detail", [
            "active" => "fpkk",
            "details" => $details,
            "termin_detail" => $termin_detail,
        ]);
    }

    public function edit($id)
    {
        // Find the SPM PUM to edit
        $spm_pum = Spm_Pum::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment',
            'proposal.suratPernyataan',
            'proposal.fpkk.termins',
            'usersPic',
        ])->findOrFail($id);

        $formSPM_PUM = [
            'proposal_id' => $spm_pum->proposal_id,
            'users_pic_id' => $spm_pum->users_pic_id,
            'tahun' => optional($spm_pum->proposal)->tahun ?? '',
            'nama_lembaga_penerima_bantuan' => optional($spm_pum->proposal->lembagaPenerimaBantuan)->nama ?? '',
            'no_proposal' => optional($spm_pum->proposal)->no_proposal ?? '',
            'nama_file_assessment' => optional($spm_pum->proposal->assessment)->nama_file ?? '',
            'nama_pic' => optional($spm_pum->usersPic)->name ?? '-',
            'nilai_pencairan' => optional($spm_pum->proposal->assessment)->jumlah_bantuan_disetujui ?? '',
            'program_kegiatan' => $spm_pum->proposal->program_kegiatan ?? '',
            'termin_pencairan' => optional($spm_pum->proposal->assessment)->termin_pencairan ?? '',
            'sektor_tjsl' => optional($spm_pum->proposal->tema)->tema ?? '',
            'id' => $spm_pum->id,
        ];

        // Prepare termin detail data for TableDetail
        $terminData = [];
        if (
            $spm_pum->proposal &&
            $spm_pum->proposal->fpkk &&
            $spm_pum->proposal->fpkk->termins &&
            $spm_pum->proposal->fpkk->termins->count() > 0
        ) {
            $terminData = $spm_pum->proposal->fpkk->termins->map(function ($item, $idx) {
                // Format tanggal_termin as "Y-m" for month picker
                $monthYear = '';
                if (!empty($item->tanggal)) {
                    $dt = Carbon::parse($item->tanggal);
                    $monthYear = $dt->format('Y-m');
                }
                return [
                    'id' => $idx + 1,
                    'tanggal_termin' => $monthYear,
                    'nominal' => $item->nominal,
                    'uid' => $item->id, // Use the actual DB id for editing
                    'kwitansi' => $item->kwitansi,
                    'invoice' => $item->invoice ?? null,
                    'already_upload' => !empty($item->kwitansi) ?? false,
                ];
            })->toArray();
        }

        return Inertia::render('TJSL/MasterData/SPM_PUM/Edit', [
            'active' => 'fpkk',
            'proposals' => [],
            'formSPM_PUM' => $formSPM_PUM,
            'terminData' => $terminData,
        ]);
    }

    public function update(Request $request)
    {
        $formData = $request->input('form');
        $status = $request->input("status");
        $terminData = $request->input("terminData", []);
        $curUser = Auth::user();
        $statusString = StatusTJSL::find($status);

        if (empty($formData) || empty($formData['id'])) {
            return back()->with('error', 'Form data or ID is required.');
        }

        $spm_pum = Spm_Pum::findOrFail($formData['id']);
        $anggaran = AnggaranTjsl::where('tahun', $spm_pum->proposal->assessment->tahun_penyaluran)
            ->first();
        $total_realisasi = 0;

        $update_data = [
            'proposal_id' => $formData['proposal_id'] ?? $spm_pum->proposal_id,
            'tahun' => $formData['tahun'] ?? $spm_pum->tahun,
            'nama_lembaga_penerima_bantuan' => $formData['nama_lembaga_penerima_bantuan'] ?? $spm_pum->nama_lembaga_penerima_bantuan,
            'no_proposal' => $formData['no_proposal'] ?? $spm_pum->no_proposal,
            'nama_file_assessment' => $formData['nama_file_assessment'] ?? $spm_pum->nama_file_assessment,
            'nama_pic' => $formData['nama_pic'] ?? $spm_pum->nama_pic,
            'nilai_pencairan' => $formData['nilai_pencairan'] ?? $spm_pum->nilai_pencairan,
            'termin_pencairan' => $formData['termin_pencairan'] ?? $spm_pum->termin_pencairan,
            'users_pic_id' => $formData['users_pic_id'] ?? $spm_pum->users_pic_id,
            'financial_pic_id' => \App\Domain\TJSL\MasterData\Models\Proposal::find($formData['proposal_id'] ?? $spm_pum->proposal_id)->financial_pic_id ?? $spm_pum->financial_pic_id,
            'status_id' => $status,
            'updated_by' => $curUser->id,
            'updated_at' => now(),
        ];

        DB::beginTransaction();

        try {
            $spm_pum->update($update_data);

            if (is_array($terminData) && count($terminData) > 0) {
                $providedIds = collect($terminData)->pluck('uid')->filter()->all();

                $proposal = Proposal::with('fpkk')->findOrFail($spm_pum->proposal_id);
                $fpkk_id = $proposal->fpkk->id ?? null;

                if ($fpkk_id) {
                    $existingTermins = FPKKTermin::where('fpkk_id', $fpkk_id)
                        ->whereIn('id', $providedIds)
                        ->get()
                        ->keyBy('id');
                } else {
                    $existingTermins = collect();
                }

                $now = now();

                foreach ($terminData as $i => $row) {
                    $tanggal = null;
                    if (!empty($row['tanggal_termin'])) {
                        $dt = Carbon::createFromFormat('Y-m', $row['tanggal_termin'])->endOfMonth();
                        $tanggal = $dt->format('Y-m-d');
                    }
                    $rowId = $row['uid'] ?? null;

                    $kwitansiFile = $request->file("terminData.$i.kwitansi");
                    $invoiceFile = $request->file("terminData.$i.invoice");

                    $kwitansiName = $row['kwitansi'] ?? null;
                    $invoiceName = $row['invoice'] ?? null;

                    if ($kwitansiFile) {
                        $originalName = fileUploadNameUnix(pathinfo($kwitansiFile->getClientOriginalName(), PATHINFO_FILENAME));
                        $extension = $kwitansiFile->getClientOriginalExtension();
                        $uniqueKwitansiName = $originalName . '_' . ($i + 1) . '.' . $extension;
                        $kwitansiFile->storeAs('tjsl/uploads/spm_pum/kwitansi', $uniqueKwitansiName, 'public');
                        $kwitansiName = $uniqueKwitansiName;

                        if (!$row['already_upload'] || $row['already_upload'] == '0') {
                            $total_realisasi += $row['nominal'];

                            // Save totalRealisasi to Anggaran if needed
                            if ($status == 4 || $status == 3) :
                                $this->calculateRealisasi($anggaran, $row['nominal'], $proposal->assessment->tema_id, $proposal->assessment->tahun_penyaluran);
                            endif;
                        }
                    }

                    if ($invoiceFile) {
                        $originalName = fileUploadNameUnix(pathinfo($invoiceFile->getClientOriginalName(), PATHINFO_FILENAME));
                        $extension = $invoiceFile->getClientOriginalExtension();
                        $uniqueInvoiceName = $originalName . '_' . ($i + 1) . '.' . $extension;
                        $invoiceFile->storeAs('tjsl/uploads/spm_pum/invoice', $uniqueInvoiceName, 'public');
                        $invoiceName = $uniqueInvoiceName;
                    }

                    if ($rowId && isset($existingTermins[$rowId])) {
                        $termin = $existingTermins[$rowId];
                        $termin->tanggal = $tanggal;
                        $termin->nominal = $row['nominal'];
                        if ($kwitansiName) $termin->kwitansi = $kwitansiName;
                        if ($invoiceName) $termin->invoice = $invoiceName;
                        $termin->updated_by = $curUser->id;
                        $termin->updated_at = $now;
                        $termin->save();
                    }
                }
            }

            $this->saveLog('spm_pum_tjsl', $spm_pum->id, "update record status : " . ($statusString ? $statusString->status : ''), $curUser->id);

            DB::commit();

            return redirect()->route('tjsl.spm_pum.index')->with('success', 'Data updated successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error update SPM/PUM: ' . $th->getMessage());

            return redirect()->route("tjsl.spm_pum.index")->with('error', 'Something went wrong!');
        }
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'spm_pum_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function editPic(Request $request, $id)
    {

        $request->validate([
            'users_pic_id' => 'required|exists:users,id',
        ]);

        $user = Auth::user();
        $spm_pum = Spm_Pum::find($id);
        $oldPic = 0;

        if (!$spm_pum) {
            return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
        }

        $oldPic = $spm_pum->users_pic_id;
        $oldPicEmail = $spm_pum->usersPic;

        DB::beginTransaction();

        try {
            $spm_pum->users_pic_id = $request->input('users_pic_id');
            $spm_pum->updated_at = Carbon::now();
            $spm_pum->save();

            $picUser = ModelsUser::find($request->input('users_pic_id'));
            $picName = $picUser ? $picUser->name : $request->input('users_pic_id');

            $newPic = $picUser;
            $sendNotification = new NotificationService();
            // send notificationFrom
            $sendNotification->sendPicChangedNotification(
                $oldPicEmail->email,
                $spm_pum->proposal->no_proposal,
                $spm_pum->proposal->lembagaPenerimaBantuan->nama,
                $spm_pum->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPicEmail->name,
                $newPic->name,
                $oldPicEmail->name,
                "SPM/PUM",
            );

            // send notificationTo
            $sendNotification->sendPicChangedNotification(
                $newPic->email,
                $spm_pum->proposal->no_proposal,
                $spm_pum->proposal->lembagaPenerimaBantuan->nama,
                $spm_pum->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPicEmail->name,
                $newPic->name,
                $newPic->name,
                "SPM/PUM",
            );

            $this->saveLog(
                'spm_pum_tjsl',
                $id,
                "update user pic to: " . $picName,
                $user ? $user->id : null
            );

            $this->saveLogPic(4, $id, $oldPic, $spm_pum->users_pic_id, $user ? $user->id : null);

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

    public function delete($id)
    {
        $spm_pum = Spm_Pum::findOrFail($id);

        if (!$spm_pum) return;

        DB::beginTransaction();
        try {
            $proposal = $spm_pum->proposal;
            if ($proposal && $proposal->fpkk) {
                // Ambil semua termin FPKK terkait
                $termins = $proposal->fpkk->termins;
                foreach ($termins as $termin) {
                    // Hapus file kwitansi jika ada
                    if ($termin->kwitansi && Storage::disk('public')->exists('tjsl/uploads/spm_pum/kwitansi/' . $termin->kwitansi)) {
                        Storage::disk('public')->delete('tjsl/uploads/spm_pum/kwitansi/' . $termin->kwitansi);
                    }
                    // Hapus file invoice jika ada
                    if ($termin->invoice && Storage::disk('public')->exists('tjsl/uploads/spm_pum/invoice/' . $termin->invoice)) {
                        Storage::disk('public')->delete('tjsl/uploads/spm_pum/invoice/' . $termin->invoice);
                    }
                    // Kosongkan data kwitansi dan invoice di database
                    $termin->kwitansi = null;
                    $termin->invoice = null;
                    $termin->save();
                }
            }

            // Delete SPM_PUM
            $spm_pum->delete();

            // Delete approval tjsl
            $spm_pum->termins()->delete();

            // Delete log
            $this->deleteLog('spm_pum_tjsl', $id);

            $this->deleteLogPic(4, $id);

            DB::commit();

            return true;
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error deleting SPM/PUM : ' . $e->getMessage());
            return false;
        }
    }

    public function download($id)
    {
        $spmPum = Spm_Pum::with('proposal.fpkk.termins')->findOrFail($id);
        $termins = $spmPum->proposal->fpkk->termins ?? [];
        $curUser = Auth::user();

        $files = [];
        foreach ($termins as $termin) {
            if ($termin->kwitansi) {
                $files[] = [
                    'path' => storage_path("app/public/tjsl/uploads/spm_pum/kwitansi/{$termin->kwitansi}"),
                    'zip_path' => 'kwitansi/' . $termin->kwitansi
                ];
            }
            if ($termin->invoice) {
                $files[] = [
                    'path' => storage_path("app/public/tjsl/uploads/spm_pum/invoice/{$termin->invoice}"),
                    'zip_path' => 'invoice/' . $termin->invoice
                ];
            }
        }

        if (count($files) === 0) {
            abort(404, "Tidak ada file untuk didownload.");
        }

        $tempDir = storage_path('app/temp');
        if (!file_exists($tempDir)) {
            mkdir($tempDir, 0777, true);
        }

        $zipFileName = 'lampiran_termin.zip';
        $zipPath = $tempDir . '/' . $zipFileName;
        $zip = new \ZipArchive;
        if ($zip->open($zipPath, \ZipArchive::CREATE | \ZipArchive::OVERWRITE) === true) {
            foreach ($files as $file) {
                if (file_exists($file['path'])) {
                    $zip->addFile($file['path'], $file['zip_path']);
                }
            }
            $zip->close();
        } else {
            abort(500, "Gagal membuat file zip.");
        }
        $saveLog = $this->saveLog('spm_pum_tjsl', $id, "download dokumen SPM/PUM", $curUser->id);

        // Create logs
        $this->auditCustomLog(Spm_Pum::class, "Download", $id);

        return response()->download($zipPath, $zipFileName)->deleteFileAfterSend(true);
    }

    private function calculateRealisasi($anggaran, $nominal, $tema_id, $tahun)
    {
        if ($tema_id == null || $tahun == null) return;

        if (!$anggaran) return;

        $anggaranDetail = $anggaran->anggaranDetails()->where('tema_id', $tema_id);

        // Get Total Realisasi
        $existingRealisasi = $anggaranDetail->first()->realisasi ?? 0;
        $komitmenSektor = $anggaranDetail->first()->komitmen ?? 0;
        $realisasi = $nominal + $existingRealisasi;
        // $existingSisaAnggaranRealisasi = $anggaranDetail->first()->sisa_anggaran_realisasi ?? 0;
        $alokasiAnggaran = $anggaranDetail->first()->alokasi ?? 0;

        $anggaran->anggaranDetails()->where('tema_id', $tema_id)
            ->update([
                'realisasi' => $realisasi,
                'realisasi_persen' => $komitmenSektor > 0 ? ($realisasi) / $komitmenSektor * 100 : 0,
                'sisa_anggaran_realisasi' => $alokasiAnggaran - $realisasi,
                'sisa_anggaran_realisasi_persen' => $alokasiAnggaran > 0 ? ($alokasiAnggaran - $realisasi) / $alokasiAnggaran * 100 : 0,
                'updated_at' => now(),
                'updated_by' => auth()->id()
            ]);
    }

    public function decision($id)
    {
        $spm_pum = Spm_Pum::with([
            'proposal.lembagaPenerimaBantuan',
            'status',
        ])->findOrFail($id);

        return Inertia::render('TJSL/MasterData/SPM_PUM/Approval', [
            'active' => 'spm_pum',
            'spmPumData' => $spm_pum,
            'options' => ['Approve', 'Feedback'],
            'id' => (int) $id,
        ]);
    }

    public function approval(Request $request, $id)
    {
        $spm_pum = Spm_Pum::findOrFail($id);
        $isApprove = $request->input('is_approve');

        DB::beginTransaction();
        try {
            if ($isApprove) {
                $spm_pum->status_id = 4; // Selesai
                $action = "approved";
                
                // Add realisasi calculation if approved
                $proposal = Proposal::with('assessment')->findOrFail($spm_pum->proposal_id);
                $anggaran = AnggaranTjsl::where('tahun', $proposal->assessment->tahun_penyaluran)->first();
                if ($anggaran) {
                    $total_nominal = $proposal->fpkk->termins->sum('nominal');
                    $this->calculateRealisasi($anggaran, $total_nominal, $proposal->assessment->tema_id, $proposal->assessment->tahun_penyaluran);
                    
                    $anggaran->update([
                        'total_realisasi' => $anggaran->total_realisasi + $total_nominal,
                        'updated_at' => now(),
                        'updated_by' => Auth::user()->id,
                    ]);
                }
            } else {
                $spm_pum->status_id = 2; // Draft/Feedback
                $action = "feedback";
            }

            $spm_pum->updated_by = Auth::user()->id;
            $spm_pum->updated_at = now();
            $spm_pum->save();

            $statusString = StatusTJSL::find($spm_pum->status_id);
            $this->saveLog('spm_pum_tjsl', $spm_pum->id, "record {$action} status : " . ($statusString ? $statusString->status : ''), Auth::user()->id);

            DB::commit();

            $label = $isApprove ? 'disetujui' : 'dikembalikan';
            return redirect()->route('tjsl.spm_pum.index')->with('success', "Data SPM/PUM berhasil {$label}");
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error SPM/PUM approval: ' . $th->getMessage());
            return redirect()->route('tjsl.spm_pum.index')->with('error', 'Something went wrong!');
        }
    }
}
