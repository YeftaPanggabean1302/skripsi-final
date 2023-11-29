<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\ActivityLog\Services\SpmLogService;
use App\Domain\MasterData\Services\BeneficiaryService;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Transaction\Applications\SpmCrudApplication;
use App\Domain\Transaction\Applications\SpmIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Transaction\Spm\SpmApprovalRequest;
use App\Http\Requests\Transaction\Spm\SpmCreateAutosaveRequest;
use App\Http\Requests\Transaction\Spm\SpmCreateRequest;
use App\Http\Requests\Transaction\Spm\SpmFinalUploadRequest;
use App\Http\Requests\Transaction\Spm\SpmUpdateRequest;
use App\Http\Resources\Notification\ReminderLog\ReminderLogResource;
use App\Http\Resources\Proposal\Fpkk\CurrentPhaseResource;
use App\Http\Resources\Transaction\Spm\SpmDetailResource;
use App\Http\Resources\Transaction\Spm\SpmEditResource;
use App\Http\Resources\Transaction\Spm\SpmIndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class SpmController extends Controller
{
    public function __construct(
        private readonly SpmIndexApplication $spmIndexApplication,
        private readonly SpmCrudApplication $spmCrudApplication,
        private readonly ProposalCrudApplication $proposalCrudApplication,
        private readonly SpmLogService $spmLogService,
        private readonly BeneficiaryService $beneficiaryService,
    ) {
    }

    /**
     * Show index page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request): Response
    {
        $data = $this->spmIndexApplication->fetch($request);

        return Inertia::render('SPM/Index', [
            'data' => ((new SpmIndexCollection($data->items))->additional(['meta' => $data->meta])),
            'spmStatuses' => ProposalStatus::getValues(),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('SPM/Create', [
            'proposals' => $this->spmCrudApplication->getFinalProposals(),
            'spmAttachmentTemplate' => $this->spmCrudApplication->getFileLinkTemplateForm(),
            'paymentTypes' => ['Tunai', 'Transfer']
        ]);
    }

    public function createAutosavePage($id): Response 
    {
        $id = (int) $id;
        $spmData = $this->spmCrudApplication->find($id);
        $proposalData = $spmData->proposal_id ? $this->proposalCrudApplication->find($spmData->proposal_id) : new Proposal();
        $proposalData->current_spm_id = $id;
        $statuses = [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK, ProposalStatus::DONE];

        abort_if(!in_array($spmData->status, $statuses), 404);

        $props = [
            'data' => new SpmEditResource($proposalData),
            'spmAttachmentTemplate' => $this->spmCrudApplication->getFileLinkTemplateForm(),
            'paymentTypes' => ['Tunai', 'Transfer'],
            'proposals' => $this->spmCrudApplication->getFinalProposals($spmData->proposal_id),
        ];

        return Inertia::render('SPM/CreateAutoSave', $props);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show($id): Response
    {
        $id = (int) $id;
        $spmData = $this->spmCrudApplication->find($id);
        $proposalData = $spmData->proposal_id ? $this->proposalCrudApplication->find($spmData->proposal_id) : new Proposal();
        $proposalData->current_spm_id = $id;
        $currentPhase = $this->spmCrudApplication->getCurrentPhase($spmData, $spmData->status);

        $props = [
            'data' => new SpmDetailResource($proposalData),
            'logs' => $this->spmLogService->getSpmLogs($id),
            'attachmentLogs' => $this->spmLogService->getSpmAttachmentsHistory($id),
            'currentPhase' => $currentPhase ? new CurrentPhaseResource($currentPhase) : null,
            'reminder_logs' => ReminderLogResource::collection($spmData->reminderLogs()->get()),
        ];

        return Inertia::render('SPM/Detail', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit($id): Response
    {
        $id = (int) $id;
        $spmData = $this->spmCrudApplication->find($id);
        $proposalData = $spmData->proposal_id ? $this->proposalCrudApplication->find($spmData->proposal_id) : new Proposal();
        $proposalData->current_spm_id = $id;
        $statuses = [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK, ProposalStatus::DONE];

        abort_if(!in_array($spmData->status, $statuses), 404);

        $props = [
            'data' => new SpmEditResource($proposalData),
            'spmAttachmentTemplate' => $this->spmCrudApplication->getFileLinkTemplateForm(),
            'paymentTypes' => ['Tunai', 'Transfer'],
            'proposals' => $this->spmCrudApplication->getFinalProposals($spmData->proposal_id),
        ];

        return Inertia::render('SPM/Edit', $props);
    }

    /**
     * Show approval page
     *
     * @param int $id
     * @return Response
     */
    public function decision($id): Response
    {
        $spmData = $this->spmCrudApplication->find((int) $id);
        $currentPhase = $this->spmCrudApplication->getCurrentPhase($spmData, $spmData->status);
        if ($currentPhase == null) {
            abort_if($spmData->status !== ProposalStatus::APPROVAL, 403);
        } else {
            abort_if($currentPhase->role->id !== Auth::user()->role->id && $currentPhase->user_id !== Auth::user()->id, 403);
        }

        $props = [
            'id' => (int) $id,
            'options' => ['Approve', 'Feedback'],
            'currentPhase' => new CurrentPhaseResource($currentPhase),
            'spmType' => $spmData->spm_type,
        ];

        return Inertia::render('SPM/Decision', $props);
    }

    /**
     * Show revision page
     *
     * @param int $id
     * @return Response
     */
    public function revision($id): Response
    {
        $id = (int) $id;
        $spmData = $this->spmCrudApplication->find($id);
        $proposalData = $this->proposalCrudApplication->find($spmData->proposal_id);
        $proposalData->current_spm_id = $id;

        return Inertia::render('SPM/Edit', [
            'data' => new SpmEditResource($proposalData),
            'spmAttachmentTemplate' => $this->spmCrudApplication->getFileLinkTemplateForm(),
            'isRevision' => true,
            'paymentTypes' => ['Tunai', 'Transfer'],
            'proposals' => $this->spmCrudApplication->getFinalProposals($spmData->proposal_id),
        ]);
    }

    /**
     * Show upload final page
     *
     * @param int $id
     * @return Response
     */
    public function final($id): Response
    {
        $props = [
            'id' => (int) $id,
        ];

        return Inertia::render('SPM/Final', $props);
    }

    /**
     * Action create new data
     *
     * @param SpmCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(SpmCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->spmCrudApplication->create($request);
        return ApplicationLayer::responseSuccess('/spm', 'Data Spm berhasil di tambahkan dengan status ' . $request['status'] . ' Spm');
    }

    public function autosave(SpmCreateAutosaveRequest $request): JsonResponse
    {
        $data = $this->spmCrudApplication->createOrUpdate($request);
        $id = $data->id;

        return ApplicationLayer::responseJsonSuccess([
            'id' => $id
        ]);
    }

    /**
     * Action update exists data
     *
     * @param SpmUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(SpmUpdateRequest $request, $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $id = (int) $id;
        $this->spmCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess("/spm/{$id}", 'Data Spm berhasil di perbaharui');
    }

    /**
     * Aksi approval Spm
     *
     * @param SpmApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(SpmApprovalRequest $request, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;

        if ($request->input('is_approve')) {
            $this->spmCrudApplication->approved($request, $id);
        } else {
            $this->spmCrudApplication->feedback($request, $id);
        }

        return ApplicationLayer::responseSuccess("/spm/{$id}", 'Data Spm berhasil di approve');
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param SpmFinalUploadRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(SpmFinalUploadRequest $request, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;

        $this->spmCrudApplication->finalUpload($request, $id);

        return ApplicationLayer::responseSuccess("/spm/{$id}", "Final upload memo penyaluran berhasil");
    }

    /**
     * Action delete exists data
     *
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function delete($id): Redirector|RedirectResponse
    {
        $id = (int) $id;

        $selectedProposalId = $this->spmCrudApplication->find($id)->proposal_id;
        $this->spmCrudApplication->delete($id, $selectedProposalId);

        return ApplicationLayer::responseSuccess('/spm', 'Data proposal berhasil di hapus');
    }

    /**
     * Render form add document
     *
     * @param integer $id
     * @return Response
     */
    public function addDocument($id): Response
    {
        $id = (int) $id;
        $this->beneficiaryService->findById($id);

        $props = [
            'supportDocument' => $this->beneficiaryService->getUnselectedSupportDocument($id),
            'beneficiaryId' => $id
        ];

        return Inertia::render('MasterData/Beneficiaries/Documents/FormBeneficiaryDocument', $props);
    }
}
