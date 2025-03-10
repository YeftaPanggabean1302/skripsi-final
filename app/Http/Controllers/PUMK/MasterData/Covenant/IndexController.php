<?php

namespace App\Http\Controllers\PUMK\MasterData\Covenant;

use App\Domain\Common\Models\Attachment;
use App\Domain\IAM\Constants\PermissionConstant;
use App\Domain\IAM\Models\User;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\MasterData\Models\ApprovalStatus;
use App\Domain\PUMK\MasterData\Models\Approver;
use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\Covenant;
use App\Domain\PUMK\MasterData\Models\CovenantDetail;
use App\Domain\PUMK\MasterData\Models\FpkkModels;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\MemoProposal;
use App\Domain\PUMK\MasterData\Models\Module;
use App\Domain\PUMK\MasterData\Models\PKSModels;
use App\Domain\PUMK\MasterData\Models\RequestStatus;
use App\Domain\PUMK\MasterData\Models\SpmPumModels;
use App\Domain\PUMK\MasterData\Models\VerifikasiModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\RekapPenyaluran\Traits\RekapPenyaluranTraits;
use App\Domain\PUMK\Reminder\Traits\ApprovalCovenantTraits;
use Illuminate\Support\Facades\File;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use ZipArchive;

use function PHPSTORM_META\type;
use App\Mail\ReminderApprovalMail;
use Illuminate\Support\Facades\Mail;
use App\Domain\PUMK\Notification\Models\Notification;

class IndexController extends Controller
{
    use LogHistoryTraits;
    use NumbersFormat;
    use RekapPenyaluranTraits;
    use ApprovalCovenantTraits;

    public function index()
    {
        return Inertia::render("PUMK/MasterData/Covenant/Index");
    }

    public function list(Request $request)
    {
        $query = Covenant::query()
            ->select(
                'covenants_pumk.*',
                'lembaga.nama_lembaga_penyalur'
            )
            ->leftJoin('lembaga_penyaluran_details_pumk as lembaga_details', 'covenants_pumk.lembaga_penyaluran_details_pumk_id', '=', 'lembaga_details.id')
            ->leftJoin('lembaga_penyaluran_pumk as lembaga', 'lembaga_details.lembaga_penyaluran_pumk_id', '=', 'lembaga.id')
            ->when(auth()->user()->hasPermissionTo(PermissionConstant::PUMK_COVENANT_APPROVE), function ($query) {
                return $query->where('covenants_pumk.status', 'selesai');
            });

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('lembaga.nama_lembaga_penyalur', 'like', '%' . $search . '%')
                    ->orWhere('covenants_pumk.nama_covenant', 'like', '%' . $search . '%')
                    ->orWhere('covenants_pumk.tahun_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere('covenants_pumk.periode', 'like', '%' . $search . '%')
                    ->orWhere('covenants_pumk.status', 'like', '%' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('covenants_pumk.tahun_penyaluran', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('covenants_pumk.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('covenants_pumk.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function store(Request $request)
    {
        $formData   = $request->input('form');
        $status     = $request->input("status");
        $curUser    = Auth::user();
        if (empty($formData)) {
            return;
        }

        $module = Module::where('name', 'Covenant')->first();
        if (!$module) {
            return;
        }

        $save_data = [
            'module_pumk_id' => $module->id,
            'nama_covenant' => $formData['nama_covenant'],
            'tahun_penyaluran' => $formData['tahun_penyaluran'],
            'lembaga_penyaluran_details_pumk_id'    => $formData['lembaga_penyaluran_details_id'],
            // 'sektor_penyaluran_pumk_id' => $formData['sektor_penyaluran_id'],
            'perjanjian_kerjasama_pumk_id' => $formData['perjanjian_kerjasama_id'],
            'pasal' => $formData['pasal'],
            'periode' => $formData['periode'],
            'nama_dokumen' => $formData['jenis_dokumen'],
            'tanggal_mulai' => $formData['tanggal_mulai'],
            'tanggal_akhir' => $formData['tanggal_akhir'],
            'status' => $status,
            'created_by' => $curUser->id,
            'updated_by' => $curUser->id,
        ];

        DB::beginTransaction();

        try {
            // Save data
            $covenant = Covenant::create($save_data);
            $requestStatus = RequestStatus::where('name', 'Belum Jatuh Tempo')->first();
            $requestStatusDueDate = RequestStatus::where('name', 'Jatuh Tempo')->first();

            if (isset($formData['reminders'])) {
                foreach ($formData['reminders'] as $key => $reminder) {
                    $covenant->covenantDetails()->create([
                        'nama_dokumen' => $reminder['name'],
                        'tanggal_jatuh_tempo' => $reminder['dueDate'],
                        'tanggal_pemenuhan' => null,
                        'request_status_pumk_id' => now()->lessThan($reminder['dueDate'])
                            ? $requestStatus->id
                            : $requestStatusDueDate->id,
                        'created_by' => $curUser->id,
                        'updated_by' => $curUser->id,
                    ]);
                }
            }

            // Save Log
            $saveLog = $this->saveLog('covenant_pumk', $covenant->id, 'create new record status : ' . $status, 1);

            DB::commit();

            return redirect()->route('pumk.covenant.index')->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Assessment: ' . $th->getMessage());

            return redirect()->route('pumk.covenant.index')->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {
        if (empty($id)) {
            return redirect()->route('pumk.covenant.index');
        }

        // Get Detail PUMK
        $detail = Covenant::find($id);
        if (!$detail) {
            return redirect()->route('pumk.covenant.index');
        }

        $detail->nama_lembaga      = $detail->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur;
        $detail->sektor_penyaluran = $detail->sektor_penyaluran_pumk?->nama_sektor_penyaluran;
        $detail->nomor_pks         = $detail->perjanjian_kerjasama_pumk?->nomor_pks;
        $detail->tanggal_pks       = isset($detail->perjanjian_kerjasama_pumk->tanggal_pks)
            ? Carbon::parse($detail->perjanjian_kerjasama_pumk->tanggal_pks)->format('d-m-Y')
            : null;

        // Check if already upload any file
        $can_be_deleted = $detail->covenantDetails->flatMap->attachments->isEmpty();

        // Create logs
        $this->auditCustomLog(Covenant::class, 'Open Detail Tab', $id);

        return Inertia::render('PUMK/MasterData/Covenant/Detail', [
            'detail' => $detail,
            'can_be_deleted' => $can_be_deleted
        ]);
    }

    public function create()
    {
        return Inertia::render('PUMK/MasterData/Covenant/Create');
    }

    public function edit($id)
    {
        if (empty($id)) {
            return;
        }

        // Get Detail PUMK
        $detail = Covenant::query()
            ->with('covenantDetails')
            ->find($id);

        if (empty($detail)) {
            return;
        }

        $detail->nama_lembaga      = $detail->lembaga_penyaluran_details_pumk->lembaga_penyaluran->nama_lembaga_penyalur;
        $detail->sektor_penyaluran = $detail->sektor_penyaluran_pumk?->nama_sektor_penyaluran;
        $detail->sektor_penyaluran = $detail->sektor_penyaluran_pumk?->nama_sektor_penyaluran;
        $detail->nomor_pks         = $detail->perjanjian_kerjasama_pumk?->nomor_pks;
        $detail->tanggal_pks       = isset($detail->perjanjian_kerjasama_pumk->tanggal_pks)
            ? Carbon::parse($detail->perjanjian_kerjasama_pumk->tanggal_pks)->format('d-m-Y')
            : null;

        // Create logs
        $this->auditCustomLog(Covenant::class, "Open Edit Tab", $id);

        return Inertia::render("PUMK/MasterData/Covenant/Edit", [
            'detail' => $detail,
            'reminderHasUploadedFile' => $this->reminderHasUploadedFile($detail->id),
        ]);
    }

    public function update(Request $request)
    {
        $formData   = $request->input('form');
        $status     = $request->input('status');
        $id         = $request->input('id');
        $curUser    = Auth::user();
        if (empty($formData)) {
            return;
        }

        $save_data = [
            'nama_covenant' => $formData['nama_covenant'],
            'tahun_penyaluran' => $formData['tahun_penyaluran'],
            'lembaga_penyaluran_details_pumk_id'    => $formData['lembaga_penyaluran_details_id'],
            // 'sektor_penyaluran_pumk_id' => $formData['sektor_penyaluran_id'],
            'perjanjian_kerjasama_pumk_id' => $formData['perjanjian_kerjasama_id'],
            'pasal' => $formData['pasal'],
            'periode' => $formData['periode'],
            'nama_dokumen' => $formData['jenis_dokumen'],
            'tanggal_mulai' => $formData['tanggal_mulai'],
            'tanggal_akhir' => $formData['tanggal_akhir'],
            'status' => $status,
            'created_by' => $curUser->id,
            'updated_by' => $curUser->id,
        ];

        DB::beginTransaction();

        try {
            // update data
            $covenant = Covenant::find($id);
            $covenant->update($save_data);

            $requestStatus = RequestStatus::where('name', 'Belum Jatuh Tempo')->first();
            $requestStatusDueDate = RequestStatus::where('name', 'Jatuh Tempo')->first();

            if (isset($formData['reminders'])) {
                $covenant->covenantDetails()->delete();
                foreach ($formData['reminders'] as $key => $reminder) {
                    $covenant->covenantDetails()->create([
                        'nama_dokumen' => $reminder['name'],
                        'tanggal_jatuh_tempo' => $reminder['dueDate'],
                        'tanggal_pemenuhan' => null,
                        'request_status_pumk_id' => now()->lessThan($reminder['dueDate'])
                            ? $requestStatus->id
                            : $requestStatusDueDate->id,
                        'created_by' => $curUser->id,
                        'updated_by' => $curUser->id,
                    ]);
                }
            }

            $saveLog = $this->saveLog('covenant_pumk', $id, "update record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("pumk.covenant.index")->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error update Covenant: ' . $th->getMessage());

            return redirect()->route("pumk.covenant.index")->with('error', 'Something went wrong!');
        }
    }

    public function delete($id)
    {
        $checkExist = Covenant::find($id);

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {
            $checkExist->covenantDetails()->delete();
            $checkExist->delete();
            $this->deleteLog("covenant_pumk", $id);
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error update Covenant: ' . $th->getMessage());
            return false;
        }
    }

    public function detailAssessment(Request $request)
    {

        $idAssessment = $request->input("id_assessment");

        // Get Details
        $details = Assessment::where("id", $idAssessment)->first();

        if (empty($details)) return [];

        return $details;
    }

    public function download($id)
    {
        // Find data
        $search = Assessment::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("pumk.covenant.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->upload_file);

        if (empty($files)) return redirect()->route("pumk.covenant.index")->with('error', 'No file can be downloaded!');
        // dd($files);
        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/uploads/assessment_pumk/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("pumk.covenant.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'assessment_' . $search->nama_file_assessment . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.covenant.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/uploads/assessment_pumk/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('assessment_pumk', $id, "download dokumen assessment", $curUser->id);

        // Create logs
        $this->auditCustomLog(Assessment::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function getHistoryLogs($id)
    {
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "covenant_pumk")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function getPksByLembagaPenyaluranDetail($lembagaPenyaluranDetailId)
    {
        $pks = PKSModels::query()
            ->whereHas('assessment', function ($query) use ($lembagaPenyaluranDetailId) {
                $query->where('lembaga_penyaluran_details_pumk_id', $lembagaPenyaluranDetailId);
            })
            ->where('status', 'selesai')
            ->first();

        return $pks ? $pks->toArray() : null;
    }

    public function reminders($covenantId)
    {
        $data = CovenantDetail::query()
            ->where('covenant_pumk_id', $covenantId)
            ->select(
                'covenant_details_pumk.id as id',
                'nama_dokumen',
                'tanggal_jatuh_tempo',
                'tanggal_pemenuhan',
                'request_statuses_pumk.name as request_status',
                'approvals_pumk.remarks as alasan',
                'attachments_pumk.upload_file as dokumen',
            )
            ->leftJoin('request_statuses_pumk', 'request_statuses_pumk.id', '=', 'covenant_details_pumk.request_status_pumk_id')
            ->leftJoin('approvals_pumk', function ($query) {
                return $query->on('approvals_pumk.requestable_id', '=', 'covenant_details_pumk.id')
                    ->on('approvals_pumk.requestable_type', '=', DB::raw("'App\Domain\PUMK\MasterData\Models\CovenantDetail'"))
                    ->on(
                        'approvals_pumk.id',
                        '=',
                        DB::raw("(
                            select max(id) from approvals_pumk
                            WHERE approvals_pumk.requestable_id = covenant_details_pumk.id
                            AND approvals_pumk.requestable_type = 'App\Domain\PUMK\MasterData\Models\CovenantDetail'
                            AND approvals_pumk.deleted_at IS NULL
                        )")
                    );
            })
            ->leftJoin('attachments_pumk', function ($query) {
                return $query->on('attachments_pumk.module_id', '=', 'covenant_details_pumk.id')
                    ->on('attachments_pumk.module_type', '=', DB::raw("'App\Domain\PUMK\MasterData\Models\CovenantDetail'"))
                    ->on(
                        'attachments_pumk.id',
                        '=',
                        DB::raw("(
                            select max(id) from attachments_pumk
                            WHERE attachments_pumk.module_id = covenant_details_pumk.id
                            AND attachments_pumk.module_type = 'App\Domain\PUMK\MasterData\Models\CovenantDetail'
                            AND attachments_pumk.deleted_at IS NULL
                        )")
                    );
            })
            ->orderBy('tanggal_jatuh_tempo', 'asc')
            ->paginate(100);

        foreach ($data as $key => $value) {
            $data[$key]['tanggal_jatuh_tempo'] = Carbon::parse($value->tanggal_jatuh_tempo)->format('d-m-Y');
            $data[$key]['tanggal_pemenuhan'] = isset($value->tanggal_pemenuhan) ? Carbon::parse($value->tanggal_pemenuhan)->format('d-m-Y') : '-';
            $data[$key]['alasan'] = $data[$key]['alasan'] ?: '-';
            $data[$key]['dokumen'] = $data[$key]['dokumen'] ?: '-';
        }

        return [
            'data' => $data
        ];
    }

    public function remindersApproval(Request $request, $covenantDetailId)
    {
        $curUser = Auth::user();
        $covenantDetail = CovenantDetail::find($covenantDetailId);
        if (!$covenantDetail || !$request->has('status')) {
            return [
                'message' => 'Covenant detail not found',
            ];
        }
        $covenant = $covenantDetail->covenant;

        $approver = Approver::query()
            ->whereHas('rule', function ($query) use ($covenant) {
                $query->where('module_pumk_id', $covenant->module_pumk_id);
            })
            ->where('role_id', $curUser->role_id)
            ->where('request_status_pumk_id', $covenantDetail->request_status_pumk_id)
            ->first();
        if (!$approver) {
            return [
                'message' => 'Approver not found',
            ];
        }

        $status = 'Terpenuhi';
        $message = ' telah disetujui oleh Team Leader';
        if ($request->status === 'Ditolak') {
            $status = 'Ditolak';
            $message = ' telah ditolak oleh Team Leader, silahkan upload kembali dokumen yang dibutuhkan.';
        }

        $requestStatus = RequestStatus::where('name', $status)->first();
        if (!$requestStatus) {
            return [
                'message' => 'Request status not found',
            ];
        }

        $approvalStatus = ApprovalStatus::where('name', $request->status)->first();
        if (!$approvalStatus) {
            return [
                'message' => 'Approval status not found',
            ];
        }

        DB::beginTransaction();
        try {
            $covenantDetail->update([
                'request_status_pumk_id' => $requestStatus->id,
                'tanggal_pemenuhan' => now(),
            ]);

            $remarks = !is_bool($request->remarks) ? $request->remarks : null;
            $covenantDetail->approvals()->create([
                'requester_user_pumk_id' => $covenant->updated_by,
                'request_status_pumk_id' => $requestStatus->id,
                'approver_pumk_id' => $approver->id,
                'approval_by_user_pumk_id' => $curUser->id,
                'approval_by_user_name' => $curUser->name,
                'approval_status_pumk_id' => $approvalStatus->id,
                'approval_date' => now(),
                'remarks' => $remarks ?? null,
                'created_by' => $curUser->id,
                'updated_by' => $curUser->id,
            ]);

            $requester_user = User::find($covenant->updated_by);
            $reminderApproval = $this->setReminderApprovalCovenant(
                $covenantDetail->id,
                $request->status,
                "<strong>" . $covenantDetail->nama_dokumen . "</strong>" . $message,
                json_encode([$requester_user->role_id])
            );

            // Send email notification using the new trait method
            $emailSent = $this->sendReminderApprovalNotification(
                $covenantDetail,
                $request->status,
                $curUser->name,
                $remarks
            );

            if ($emailSent) {
                Log::channel("email_log")->info("Email notification sent for reminder approval: " . $covenantDetail->id);
            }

            $saveLog = $this->saveLog(
                'covenant_pumk',
                $covenant->id,
                "update record " . $covenantDetail->nama_dokumen . "  " . $requestStatus->name,
                $curUser->id
            );

            DB::commit();

            return redirect()->route("pumk.covenant.detail", $covenant->id)->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error update Covenant: ' . $th->getMessage());

            return redirect()->route("pumk.covenant.detail", $covenant->id)->with('error', 'Something went wrong!');
        }
    }

    public function reminderHasUploadedFile($covenantId)
    {
        $uploadStatuses = RequestStatus::whereNotIn('name', ['Belum Jatuh Tempo', 'Jatuh Tempo'])->pluck('id');

        return CovenantDetail::query()
            ->where('covenant_pumk_id', $covenantId)
            ->whereIn('request_status_pumk_id', $uploadStatuses)
            ->exists();
    }

    public function uploadFileCovenant(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $fileName   = "";
        $curUser    = Auth::user();

        if (empty($formData) && empty($fileData)) return;

        if (!empty($fileData)):
            DB::beginTransaction();
            try {
                $curUser = Auth::user();
                $covenantDetail = CovenantDetail::find($formData["covenant_dokumen_id"]);
                $covenant = $covenantDetail->covenant;
                $tanggalPemenuhan = Carbon::createFromFormat('d-m-Y', $formData["tanggal_pemenuhan"]);
                $updateStatus = $covenantDetail->update(["tanggal_pemenuhan" => $tanggalPemenuhan, "request_status_pumk_id" => 1]);
                if ($covenantDetail->attachments()):
                    foreach ($covenantDetail->attachments() as $file) {
                        File::delete(storage_path('uploads/covenant_pumk/' . $file->upload_file));
                    }
                    $covenantDetail->attachments()->delete();
                endif;
                foreach ($fileData["upload_file"] as $key => $value) :
                    $fileName = $covenantDetail->covenant->nama_covenant . "-" . $covenantDetail->nama_dokumen . "." . $value->getClientOriginalExtension();
                    $create = $covenantDetail->attachments()->create([
                        'upload_file' => $fileName,
                        'created_by' => $curUser->id,
                        'updated_by' => $curUser->id,
                    ]);
                    // save data in path
                    $path = $value->storeAs('uploads/covenant_pumk', $fileName, 'public'); // Store in the public/uploads directory

                endforeach;

                $reminderApproval = $this->setReminderApprovalCovenant(
                    $covenantDetail->id,
                    "upload_reminder",
                    "<strong>" . $curUser->name . "</strong>" . " telah mengunggah dokumen dan menunggu persetujuan untuk " . $covenantDetail->nama_dokumen,
                    json_encode([7])
                );

                // Send email notification using the new trait method
                $emailSent = $this->sendReminderApprovalNotification(
                    $covenantDetail,
                    "upload_reminder",
                    $curUser->name,
                );

                if ($emailSent) {
                    Log::channel("email_log")->info("Email notification sent for reminder approval: " . $covenantDetail->id);
                }

                $saveLog = $this->saveLog(
                    'covenant_pumk',
                    $covenant->id,
                    "upload dokumen " . $covenantDetail->nama_dokumen,
                    $curUser->id
                );

                DB::commit();

                redirect()->route("pumk.covenant.detail", $covenant->id)->with('success', 'File uploaded successfully!');
            } catch (\Throwable $th) {
                DB::rollBack();

                Log::error('Error upload Covenant: ' . $th->getMessage());

                redirect()->route("pumk.covenant.detail", $covenant->id)->with('error', 'Something went wrong!');
            }
        endif;
    }

    public function deleteReminderCovenant($covenantDetailId)
    {
        $checkExist = CovenantDetail::find($covenantDetailId);

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {
            $checkExist->delete();
            $this->deleteLog("reminder_covenant", $covenantDetailId);
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error delete reminder covenant: ' . $th->getMessage());
            return false;
        }
    }
}
