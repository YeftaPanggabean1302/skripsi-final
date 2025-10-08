<?php

namespace App\Http\Controllers\TJSL\MasterData\Covenants;

use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\Covenant;
use App\Domain\TJSL\MasterData\Models\GeneralSetting;
use App\Domain\TJSL\MasterData\Models\Modules;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;
use App\Services\TJSL\CovenantNotificationService;
use App\Services\TJSL\NewCovenantNotificationService;
use App\Services\TJSL\CovenantDocumentApprovalNotificationService;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    private function findDetailOrFail($covenantId, $detailId)
    {
        $covenant = Covenant::find($covenantId);
        if (!$covenant) {
            abort(404, 'Covenant not found');
        }
        $detail = $covenant->covenantDetails()->where('id', $detailId)->first();
        if (!$detail) {
            abort(404, 'Reminder not found');
        }
        return [$covenant, $detail];
    }

    public function index()
    {
        return Inertia::render("TJSL/MasterData/Covenant/Index");
    }

    public function list(Request $request)
    {
        $query = Covenant::query()
            ->select(
                'covenant_tjsl.id',
                'assessment_tjsl.tahun_penyaluran',
                'covenant_tjsl.nama_covenant',
                'lembaga_penerima_bantuan_tjsl.nama as nama_lembaga_penerima_bantuan',
                'proposal_tjsl.program_kegiatan',
                'covenant_tjsl.periode',
                'status_tjsl.status',
            )
            ->join('assessment_tjsl', 'covenant_tjsl.proposal_id', '=', 'assessment_tjsl.proposal_id')
            ->join('proposal_tjsl', 'covenant_tjsl.proposal_id', '=', 'proposal_tjsl.id')
            ->join('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->join('status_tjsl', 'covenant_tjsl.status_id', '=', 'status_tjsl.id')
            ->whereNull('assessment_tjsl.deleted_at')
            ->whereNull('proposal_tjsl.deleted_at')
            ->whereNull('lembaga_penerima_bantuan_tjsl.deleted_at');

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('lembaga_penerima_bantuan_tjsl.nama', 'like', '%' . $search . '%')
                    ->orWhere('covenant_tjsl.nama_covenant', 'like', '%' . $search . '%')
                    ->orWhere('assessment_tjsl.tahun_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere('covenant_tjsl.periode', 'like', '%' . $search . '%')
                    ->orWhere('status_tjsl.status', 'like', '%' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('assessment_tjsl.tahun_penyaluran', $request->input('year'));
        }

        // If Custom Filter Exist
        if ($request->has('custom') && !empty($request->input('custom'))) {
            $custom = $request->input('custom');
            $query->where(function ($q) use ($custom) {
                $q->where('status_tjsl.status', $custom);
            });
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('covenant_tjsl.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function listLembaga(Request $request, $id)
    {
        $query = Covenant::query()
            ->select(
                'covenant_tjsl.id',
                'proposal_tjsl.no_proposal as nomor_proposal',
                'assessment_tjsl.tahun_penyaluran',
                'covenant_tjsl.nama_covenant',
                'lembaga_penerima_bantuan_tjsl.nama as nama_lembaga_penerima_bantuan',
                'proposal_tjsl.program_kegiatan',
                'covenant_tjsl.periode',
                'status_tjsl.status',
            )
            ->join('assessment_tjsl', 'covenant_tjsl.proposal_id', '=', 'assessment_tjsl.proposal_id')
            ->join('proposal_tjsl', 'covenant_tjsl.proposal_id', '=', 'proposal_tjsl.id')
            ->join('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->join('status_tjsl', 'covenant_tjsl.status_id', '=', 'status_tjsl.id')
            ->whereNull('assessment_tjsl.deleted_at')
            ->whereNull('proposal_tjsl.deleted_at')
            ->whereNull('lembaga_penerima_bantuan_tjsl.deleted_at')
            ->where('lembaga_penerima_bantuan_tjsl.id', $id);

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('covenant_tjsl.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function create()
    {
        // Get id status
        $statusTjsl = StatusTJSL::where("status", "selesai")->first();

        // Get list of Proposal that has PKS and certain status
        // Use chunking and cursor to handle large datasets efficiently
        $proposals = [];
        // Get proposal IDs that have already been used in covenants
        $usedProposalIds = Covenant::pluck('proposal_id')->filter()->unique();

        //get settings
        $covenantNameSettings = GeneralSetting::where('name', 'covenantNameSettings')->first();
        $covenantDokumentTypeSettings = GeneralSetting::where('name', 'covenantDokumentTypeSettings')->first();

        $optionsName = [];
        if ($covenantNameSettings) {
            $names = json_decode($covenantNameSettings->value, true);
            if (is_array($names)) {
            foreach ($names as $name) {
                $optionsName[] = [
                'value' => $name,
                'label' => $name,
                ];
            }
            }
        }

        $optionsDokumenType = [];
        if ($covenantDokumentTypeSettings) {
            $dokumens = json_decode($covenantDokumentTypeSettings->value, true);
            if (is_array($dokumens)) {
            foreach ($dokumens as $dokumen) {
                $optionsDokumenType[] = [
                'value' => $dokumen,
                'label' => $dokumen,
                ];
            }
            }
        }

        Proposal::with('lembagaPenerimaBantuan', 'assessment.tema', 'suratPernyataan.perjanjianKerjaSama')
            ->whereHas('suratPernyataan.perjanjianKerjaSama', function ($query) use ($statusTjsl) {
                $query->where('status_id', $statusTjsl->id);
            })
            ->whereNotIn('id', $usedProposalIds)
            ->cursor()
            ->each(function ($proposal) use (&$proposals) {
                $proposals[] = [
                    'value' => $proposal->id,
                    'label' => ($proposal->no_proposal ?? '') . "-" . (optional($proposal->lembagaPenerimaBantuan)->nama ?? ""),
                    'nama_lembaga_penerima' => optional($proposal->lembagaPenerimaBantuan)->nama ?? "",
                    'sektor_penyaluran' => optional(optional($proposal->assessment)->tema)->tema ?? "",
                    'tahun_penyaluran' => optional($proposal->assessment)->tahun_penyaluran ?? "",
                    'nomor_pks' => optional(optional($proposal->suratPernyataan)->perjanjianKerjaSama)->nomor_pks ?? "",
                    'tanggal_pks' => Carbon::parse(optional(optional($proposal->suratPernyataan)->perjanjianKerjaSama)->tanggal_pks)->format('d-m-Y') ?? "",
                ];
            });

        return Inertia::render("TJSL/MasterData/Covenant/Create", [
            'proposals' => $proposals,
            'covenantNameSettings' => $optionsName,
            'covenantDokumentTypeSettings' => $optionsDokumenType,
        ]);
    }

    public function store(Request $request)
    {
        $formData   = $request->input('form');
        $status     = $request->input("status");
        $curUser    = Auth::user();

        if (empty($formData)) return;

        $module = Modules::where('name', 'Covenant')->first();

        if (!$module) return;

        $statusTjsl = StatusTJSL::where("status", $status)->first();

        if (!$statusTjsl) return;

        $save_data = [
            'modules_id' => $module->id,
            'proposal_id' => $formData['proposal_id'] ?? null,
            'status_id' => $statusTjsl->id ?? null,
            'nama_covenant' => $formData['nama_covenant'] ?? null,
            'nama_covenant_lainnya' => $formData['nama_covenant_lainnya'] ?? null,
            'pasal' => $formData['pasal'] ?? null,
            'periode' => $formData['periode'] ?? null,
            'jenis_dokument' => $formData['jenis_dokumen'] ?? null,
            'tanggal_mulai' => $formData['tanggal_mulai'] ?? null,
            'tanggal_akhir' => $formData['tanggal_akhir'] ?? null,
            'created_by' => $curUser->id,
            'updated_by' => $curUser->id,
        ];

        DB::beginTransaction();

        try {
            // Save data
            $covenant = Covenant::create($save_data);
            $belumJatuhTempo = StatusTJSL::where('status', 'Belum Jatuh Tempo')->first();
            $jatuhTempo = StatusTJSL::where('status', 'Jatuh Tempo')->first();

            if (isset($formData['reminders'])) {
                foreach ($formData['reminders'] as $key => $reminder) {
                    $detail = $covenant->covenantDetails()->create([
                        'nama_dokumen' => $reminder['name'],
                        'tanggal_jatuh_tempo' => Carbon::parse($reminder['dueDate'])->format('Y-m-d'),
                        'tanggal_pemenuhan' => null,
                        'status_id' => (Carbon::parse($reminder['dueDate'])->isPast()) ? $jatuhTempo->id : $belumJatuhTempo->id,
                        'created_by' => $curUser->id,
                        'updated_by' => $curUser->id,
                    ]);

                    // Save approval log on the created detail (guard if relation doesn't exist)
                    if (method_exists($detail, 'approvals')) {
                        $detail->approvals()->create([
                            'request_users_tjsl_id' => Auth::user()->id,
                            'request_status_tjsl_id' => (Carbon::parse($reminder['dueDate'])->isPast()) ? $jatuhTempo->id : $belumJatuhTempo->id,
                            'created_by' => Auth::user()->id,
                            'created_at' => now(),
                        ]);
                    }
                }
            }

            // Save Log
            $saveLog = $this->saveLog('covenant_tjsl', $covenant->id, 'create new record status : ' . $status, 1);

            DB::commit();

            // Send notification to approvers (non-blocking if fails)
            try {
                app(NewCovenantNotificationService::class)->send($covenant->fresh([
                    'proposal.lembagaPenerimaBantuan',
                    'proposal.assessment',
                ]), true);
            } catch (\Throwable $mailErr) {
                Log::warning('New covenant notification failed: ' . $mailErr->getMessage());
            }

            return redirect()->route('tjsl.covenant.index')->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Covenant: ' . $th->getMessage());

            return redirect()->route('tjsl.covenant.index')->with('error', 'Something went wrong!');
        }
    }

    // replaced empty detail() with a real implementation and added helpers
    public function detail($id)
    {
        $covenant = Covenant::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment.tema',
            'proposal.suratPernyataan.perjanjianKerjaSama',
            'covenantDetails.status',
            'status',
        ])->find($id);

        if (!$covenant) {
            return redirect()->route('tjsl.covenant.index')->with('error', 'Covenant not found');
        }

        $proposal = $covenant->proposal;
        $perjanjian = optional($proposal)->suratPernyataan ? optional($proposal->suratPernyataan->perjanjianKerjaSama) : null;
        $assessment = optional($proposal)->assessment;

        $detail = [
            'id' => $covenant->id,
            'status' => optional($covenant->status)->status ?? null,
            'nama_covenant' => $covenant->nama_covenant ?? $covenant->nama_covenant_lainnya ?? null,
            'nomor_proposal' => optional($proposal)->no_proposal ?? null,
            'tahun_penyaluran' => optional($assessment)->tahun_penyaluran ?? null,
            'nama_lembaga' => optional(optional($proposal)->lembagaPenerimaBantuan)->nama ?? null,
            'lembaga_penyaluran_details_id' => $covenant->lembaga_penyaluran_details_id ?? null,
            'sektor_penyaluran_id' => optional($assessment)->tema_id ?? null,
            'sektor_penyaluran' => optional(optional($assessment)->tema)->tema ?? null,
            'perjanjian_kerjasama_id' => $perjanjian->id ?? null,
            'nomor_pks' => $perjanjian->nomor_pks ?? null,
            'tanggal_pks' => $perjanjian->tanggal ? Carbon::parse($perjanjian->tanggal)->format('d-m-Y') : null,
            'pasal' => $covenant->pasal ?? null,
            'periode' => $covenant->periode ?? null,
            'nama_dokumen' => $covenant->nama_dokumen ?? null,
            'tanggal_mulai' => $covenant->tanggal_mulai ? Carbon::parse($covenant->tanggal_mulai)->format('d-m-Y') : null,
            'tanggal_akhir' => $covenant->tanggal_akhir ? Carbon::parse($covenant->tanggal_akhir)->format('d-m-Y') : null,
            'jenis_dokumen' => $covenant->jenis_dokument ?? null,
        ];

        $canBeDeleted = $covenant->covenantDetails()->whereHas('status', function ($q) {
            $q->whereIn('status', ['Terpenuhi', 'Menunggu Persetujuan', 'Ditolak']);
        })->exists();

        return Inertia::render("TJSL/MasterData/Covenant/Detail", [
            'detail' => $detail,
            'can_be_deleted' => $canBeDeleted,
        ]);
    }

    // Provide reminder list used by the frontend table. Returns list (no pagination).
    public function reminderList($id)
    {
        $covenant = Covenant::with(['covenantDetails.status'])->find($id);

        if (!$covenant) {
            return response()->json(['data' => []]);
        }

        $rows = $covenant->covenantDetails->map(function ($d) {
            // Build public URL if file stored in 'public' disk
            $doc = $d->dokumen;
            $docUrl = "-";
            if (!empty($doc) && $doc !== "-") {
                if (Str::startsWith($doc, ['http://', 'https://'])) {
                    $docUrl = $doc;
                } else {
                    $docUrl = asset('storage/' . ltrim($doc, '/'));
                }
            }

            return [
                'id' => $d->id,
                'nama_dokumen' => $d->nama_dokumen,
                'tanggal_jatuh_tempo' => $d->tanggal_jatuh_tempo ? Carbon::parse($d->tanggal_jatuh_tempo)->format('d-m-Y') : "-",
                'tanggal_pemenuhan' => $d->tanggal_pemenuhan ? Carbon::parse($d->tanggal_pemenuhan)->format('d-m-Y') : "-",
                'dokumen' => $docUrl,
                'status' => optional($d->status)->status ?? "-",
                'alasan' => $d->alasan ?? "-",
                'status_id' => $d->status_id ?? null,
                'created_by' => $d->created_by ?? null,
            ];
        });

        return [
            'data' => $rows
        ];
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'covenant_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    // Delete covenant if allowed (no reminders). Soft/hard delete depends on model; here we use delete()
    public function delete($id)
    {
        $covenant = Covenant::with('covenantDetails')->find($id);

        if (!$covenant) {
            return redirect()->route('tjsl.covenant.index')->with('error', 'Covenant not found');
        }

        if ($covenant->covenantDetails()->count() > 0) {
            return redirect()->route('tjsl.covenant.index')->with('error', 'Cannot delete covenant with reminders');
        }

        DB::beginTransaction();
        try {
            // Optionally delete related rows if needed; here covenantDetails count is zero, so just delete covenant.
            $covenant->delete();

            // Save Log
            $this->saveLog('covenant_tjsl', $id, 'delete record', 1);

            DB::commit();

            return redirect()->route('tjsl.covenant.index')->with('success', 'Covenant deleted successfully');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error("Error deleting covenant: " . $th->getMessage());
            return redirect()->route('tjsl.covenant.index')->with('error', 'Something went wrong while deleting');
        }
    }

    // Upload file for a reminder row
    public function uploadReminderFile(Request $request, $covenantId, $detailId)
    {
        [$covenant, $detail] = $this->findDetailOrFail($covenantId, $detailId);

        if (!$request->hasFile('file')) {
            return response()->json(['message' => 'File is required'], 422);
        }

        $tanggalPemenuhan = $request->input('tanggal_pemenuhan');

        if (empty($tanggalPemenuhan)) {
            return response()->json(['message' => 'Tanggal pemenuhan is required'], 422);
        }

        try {
            $parsedDate = Carbon::createFromFormat('d-m-Y', $tanggalPemenuhan)->format('Y-m-d');
        } catch (\Throwable $e) {
            return response()->json(['message' => 'Invalid tanggal_pemenuhan format, use dd-mm-YYYY'], 422);
        }

        DB::beginTransaction();

        try {
            $file = $request->file('file');
            $originalName = $file->getClientOriginalName();
            // Use fileUploadNameUnix helper to generate a unique file name
            $fileName = fileUploadNameUnix($originalName);
            $path = $file->storeAs("tjsl/covenants/reminder", $fileName, 'public');

            // Prefer status "Menunggu Persetujuan"
            $statusId = getStatusIdByNameTjsl('Menunggu Persetujuan') ?? 0;

            $detail->update([
                'dokumen' => $fileName,
                'tanggal_pemenuhan' => $parsedDate,
                'status_id' => $statusId,
                'updated_by' => Auth::id(),
            ]);

            $this->saveLog('covenant_tjsl', $covenant->id, "Upload dokumen covenant : " . $fileName, Auth::id());

            DB::commit();

            // Send approval notification email (non-blocking)
            try {
                app(CovenantDocumentApprovalNotificationService::class)
                    ->send(
                        $covenant->fresh(['proposal']),
                        $detail->fresh(),
                        Auth::user(),
                        true
                    );
            } catch (\Throwable $mailErr) {
                Log::warning('Covenant approval email failed: ' . $mailErr->getMessage());
            }

            return response()->json(['success' => true]);
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Upload Covenant Reminder error: ' . $th->getMessage());
            return response()->json(['message' => 'Upload failed'], 500);
        }
    }

    // Approve a reminder row
    public function approveReminder($covenantId, $detailId)
    {
        [$covenant, $detail] = $this->findDetailOrFail($covenantId, $detailId);

        $statusId = getStatusIdByNameTjsl('Terpenuhi') ?? $detail->status_id;

        $allTerpenuhi = $covenant->covenantDetails()->whereHas('status', function ($q) {
            $q->where('status', 'Terpenuhi');
        })->count() + 1 === $covenant->covenantDetails()->count();

        DB::beginTransaction();

        try {

            $detail->update([
                'status_id' => $statusId,
                'updated_by' => Auth::id(),
            ]);

            $detail->approvals()->update([
                'approval_users_tjsl_id' => Auth::user()->id,
                'approval_status_tjsl_id' => $statusId,
                'approval_date' => now(),
                'notes' => "-",
                'updated_by' => Auth::user()->id,
                'updated_at' => now(),
            ]);

            if ($allTerpenuhi) {
                $covenant->update([
                    'status_id' => getStatusIdByNameTjsl('Selesai') ?? $covenant->status_id,
                ]);
            }

            $this->saveLog('covenant_tjsl', $covenant->id, "Setujui reminder {$detail->nama_dokumen}", Auth::id());

            DB::commit();

            // NEW: send notification email (approve)
            try {
                app(CovenantNotificationService::class)
                    ->sendReminderStatusEmail(
                        $covenant->fresh(['status']),
                        $detail->fresh('status'),
                        'approved',
                        null,
                        true
                    );
            } catch (\Throwable $e) {
                Log::warning('Approve reminder email failed: ' . $e->getMessage());
            }

            return response()->json(['success' => true]);
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Approve Covenant Reminder error: ' . $th->getMessage());
            return response()->json(['message' => 'Approve failed'], 500);
        }
    }

    // Reject a reminder row
    public function rejectReminder(Request $request, $covenantId, $detailId)
    {
        [$covenant, $detail] = $this->findDetailOrFail($covenantId, $detailId);

        $alasan = trim((string) $request->input('alasan', ''));

        if ($alasan === '') {
            return response()->json(['message' => 'Alasan is required'], 422);
        }

        DB::beginTransaction();
        try {
            $statusId = getStatusIdByNameTjsl('Ditolak') ?? $detail->status_id;

            $detail->update([
                'status_id' => $statusId,
                'alasan' => $alasan,
                'updated_by' => Auth::id(),
            ]);

            $detail->approvals()->update([
                'approval_users_tjsl_id' => Auth::user()->id,
                'approval_status_tjsl_id' => $statusId,
                'approval_date' => now(),
                'notes' => $alasan,
                'updated_by' => Auth::user()->id,
                'updated_at' => now(),
            ]);

            $this->saveLog('covenant_tjsl', $covenant->id, "Ditolak reminder #{$detail->nama_dokumen} alasan: {$alasan}", Auth::id());

            DB::commit();

            // NEW: send notification email (reject)
            try {
                app(CovenantNotificationService::class)
                    ->sendReminderStatusEmail(
                        $covenant->fresh(['status']),
                        $detail->fresh('status'),
                        'rejected',
                        $alasan,
                        true
                    );
            } catch (\Throwable $e) {
                Log::warning('Reject reminder email failed: ' . $e->getMessage());
            }

            return response()->json(['success' => true]);
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Reject Covenant Reminder error: ' . $th->getMessage());
            return response()->json(['message' => 'Reject failed'], 500);
        }
    }

    // Delete a reminder row
    public function deleteReminder($covenantId, $detailId)
    {
        [$covenant, $detail] = $this->findDetailOrFail($covenantId, $detailId);

        DB::beginTransaction();
        try {

            // Delete approvals for each detail
            foreach ($detail->approvals as $approval) {
                $approval->delete();
            }

            $detail->delete();

            $this->saveLog('covenant_tjsl', $covenant->id, "Delete covenant #{$detail->nama_dokumen}", Auth::id());

            DB::commit();
            return response()->json(['success' => true]);
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Delete Covenant Reminder error: ' . $th->getMessage());
            return response()->json(['message' => 'Delete failed'], 500);
        }
    }

    public function deleteCovenant($id)
    {
        $covenant = Covenant::findOrFail($id);

        DB::beginTransaction();
        try {
            // Delete approvals for each detail
            foreach ($covenant->covenantDetails as $detail) {
                if (method_exists($detail, 'approvals')) {
                    $detail->approvals()->delete();
                }
            }

            $covenant->covenantDetails()->delete();

            $covenant->delete();

            $this->deleteLog('covenant_tjsl', $covenant->id);

            DB::commit();
            return response()->json(['success' => true]);
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Delete Covenant error: ' . $th->getMessage());
            return response()->json(['message' => 'Delete failed'], 500);
        }
    }

    public function edit($id)
    {
        $covenant = Covenant::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment.tema',
            'proposal.suratPernyataan.perjanjianKerjaSama',
            'covenantDetails',
            'status',
        ])->find($id);

        $canUpdate = true;

        if (!$covenant) {
            return redirect()->route('tjsl.covenant.index')->with('error', 'Covenant not found');
        }

        $proposal = $covenant->proposal;
        $perjanjian = optional($proposal)->suratPernyataan ? optional($proposal->suratPernyataan->perjanjianKerjaSama) : null;
        $assessment = optional($proposal)->assessment;

        $rows = $covenant->covenantDetails->map(function ($d) {
            return [
                'id' => $d->id,
                'active' => $d->dokumen != null ? true : false,
                'nama_dokumen' => $d->nama_dokumen,
                'batas_waktu' => $d->tanggal_jatuh_tempo ? Carbon::parse($d->tanggal_jatuh_tempo)->format('Y-m-d') : "",
            ];
        })->values()->toArray();

        // Check if reminder already fulfilled (has dokumen), if so, disable changing periode
        if ($covenant->covenantDetails()->whereNotNull('dokumen')->exists()) {
            $canUpdate = false;
        }

        $detail = [
            'id' => $covenant->id,
            'proposal_id' => $covenant->proposal_id,
            'nama_proposal' => $proposal->no_proposal ?? '',
            'nama_lembaga_penerima' => optional($proposal->lembagaPenerimaBantuan)->nama ?? "",
            'sektor_penyaluran' => optional(optional($assessment)->tema)->tema ?? "",
            'tahun_penyaluran' => optional($assessment)->tahun_penyaluran ?? "",
            'nomor_pks' => $perjanjian->nomor_pks ?? "",
            'tanggal_pks' => isset($perjanjian->tanggal) ? Carbon::parse($perjanjian->tanggal)->format('d-m-Y') : "",
            'nama_covenant' => $covenant->nama_covenant ?? "",
            'nama_covenant_lainnya' => $covenant->nama_covenant_lainnya ?? "",
            'pasal' => $covenant->pasal ?? "",
            'periode' => $covenant->periode ?? "",
            'jenis_dokumen' => $covenant->jenis_dokument ?? "",
            'tanggal_mulai' => $covenant->tanggal_mulai ? Carbon::parse($covenant->tanggal_mulai)->format('Y-m-d') : "",
            'tanggal_akhir' => $covenant->tanggal_akhir ? Carbon::parse($covenant->tanggal_akhir)->format('Y-m-d') : "",
            'status' => $covenant->status ? $covenant->status->status : null,
            'canUpdate' => $canUpdate,
        ];

        return Inertia::render("TJSL/MasterData/Covenant/Edit", [
            'detail' => $detail,
            'rows' => $rows,
        ]);
    }

    public function update(Request $request, $id)
    {
        $covenant = Covenant::with('covenantDetails.approvals')->find($id);
        if (!$covenant) {
            return redirect()->route('tjsl.covenant.index')->with('error', 'Covenant not found');
        }

        $formData = $request->input('form', []);
        $rows     = $request->input('rows', []);
        $status   = $request->input('status', null);
        $newReminders = $request->input('form.reminders', []);
        $curUser  = Auth::user();
        $canUpdate = $request->input('update', true);

        // Capture old periode BEFORE updating, and prepare incoming periode safely
        $originalPeriode = $covenant->periode;
        $incomingPeriode = $formData['periode'] ?? $covenant->periode;

        $statusTjsl = $status ? StatusTJSL::where('status', $status)->first() : null;

        $updateData = [
            'status_id' => $statusTjsl ? $statusTjsl->id : $covenant->status_id,
            'nama_covenant' => $formData['nama_covenant'] ?? $covenant->nama_covenant,
            'nama_covenant_lainnya' => $formData['nama_covenant_lainnya'] ?? $covenant->nama_covenant_lainnya,
            'pasal' => $formData['pasal'] ?? $covenant->pasal,
            'periode' => $formData['periode'] ?? $covenant->periode,
            'jenis_dokument' => $formData['jenis_dokumen'] ?? $covenant->jenis_dokument,
            'tanggal_mulai' => $formData['tanggal_mulai'] ?? null,
            'tanggal_akhir' => $formData['tanggal_akhir'] ?? null,
            'updated_by' => $curUser->id,
        ];

        DB::beginTransaction();

        try {
            $covenant->update($updateData);

            if ($canUpdate) {
                foreach ($covenant->covenantDetails as $detail) {
                    if (method_exists($detail, 'approvals')) {
                        $detail->approvals()->delete();
                    }
                }

                $covenant->covenantDetails()->delete();

                $belumJatuhTempo = StatusTJSL::where('status', 'Belum Jatuh Tempo')->first();
                $jatuhTempo = StatusTJSL::where('status', 'Jatuh Tempo')->first();

                foreach ($newReminders as $row) {

                    if (empty($row['name']) || empty($row['dueDate'])) {
                        continue;
                    }
                    $due = Carbon::parse($row['dueDate'])->format('Y-m-d');

                    $detail = $covenant->covenantDetails()->create([
                        'nama_dokumen' => $row['name'],
                        'tanggal_jatuh_tempo' => $due,
                        'tanggal_pemenuhan' => null,
                        'status_id' => (Carbon::parse($due)->isPast()) ? $jatuhTempo->id : $belumJatuhTempo->id,
                        'created_by' => $curUser->id,
                        'updated_by' => $curUser->id,
                    ]);

                    if (method_exists($detail, 'approvals')) {
                        $detail->approvals()->create([
                            'request_users_tjsl_id' => $curUser->id,
                            'request_status_tjsl_id' => (Carbon::parse($due)->isPast()) ? $jatuhTempo->id : $belumJatuhTempo->id,
                            'created_by' => $curUser->id,
                            'created_at' => now(),
                        ]);
                    }
                };
            }

            $this->saveLog('covenant_tjsl', $covenant->id, 'update record status : ' . ($status ?? '-'),  Auth::id());

            DB::commit();
            return redirect()->route('tjsl.covenant.detail', ['id' => $covenant->id])->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error update Covenant: ' . $th->getMessage());
            return redirect()->route('tjsl.covenant.index')->with('error', 'Something went wrong!');
        }
    }

    public function detailLembaga($id)
    {
        $covenant = Covenant::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment.tema',
            'proposal.suratPernyataan.perjanjianKerjaSama',
            'covenantDetails.status',
            'status',
        ])->find($id);

        if (!$covenant) {
            return redirect()->route('tjsl.covenant.index')->with('error', 'Covenant not found');
        }

        $proposal = $covenant->proposal;
        $perjanjian = optional($proposal)->suratPernyataan ? optional($proposal->suratPernyataan->perjanjianKerjaSama) : null;
        $assessment = optional($proposal)->assessment;

        $detail = [
            'id' => $covenant->id,
            "nama_covenant" => $covenant->nama_covenant ?? $covenant->nama_covenant_lainnya ?? null,
            "nomor_proposal" => optional($proposal)->no_proposal ?? null,
            "tahun_penyaluran" => optional($assessment)->tahun_penyaluran ?? null,
            "nama_lembaga_penerima" => optional(optional($proposal)->lembagaPenerimaBantuan)->nama ?? null,
            "sektor_penyaluran" => optional(optional($assessment)->tema)->tema ?? null,
            "nomor_pks_surat_pernyataan" => $perjanjian->nomor_pks ?? null,
            "tanggal_pks" => $perjanjian->tanggal ? Carbon::parse($perjanjian->tanggal)->format('d-m-Y') : null,
            "pasal" => $covenant->pasal ?? null,
            "periode" => $covenant->periode ?? null,
            "jenis_dokumen" => $covenant->jenis_dokument ?? null,
        ];

        return response()->json(['data' => $detail]);
    }
}
