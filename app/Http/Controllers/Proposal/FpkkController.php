<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\ActivityLog\Services\FpkkLogService;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\IAM\Models\User;
use App\Domain\MasterData\Models\Headcount;
use App\Domain\Proposal\Applications\FpkkCrudApplication;
use App\Domain\Proposal\Applications\FpkkIndexApplication;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Proposal;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountApprovalRequest;
use App\Http\Requests\Proposal\Fpkk\AddHeadcountRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkApprovalRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkCreateAutosaveRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkCreateRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkFinalUploadRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkUpdateRequest;
use App\Http\Resources\MasterData\Headcount\HeadcountDetailResource;
use App\Http\Resources\Notification\ReminderLog\ReminderLogResource;
use App\Http\Resources\Proposal\Fpkk\CurrentPhaseResource;
use App\Http\Resources\Proposal\Fpkk\FpkkDetailResource;
use App\Http\Resources\Proposal\Fpkk\FpkkEditResource;
use App\Http\Resources\Proposal\Fpkk\FpkkIndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class FpkkController extends Controller
{
    public function __construct(
        private readonly FpkkIndexApplication $fpkkIndexApplication,
        private readonly FpkkCrudApplication $fpkkCrudApplication,
        private readonly FpkkLogService $fpkkLogService,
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
        $data = $this->fpkkIndexApplication->fetch($request);

        return Inertia::render('FPKK/Index', [
            'data' => ((new FpkkIndexCollection($data->items))->additional(['meta' => $data->meta])),
            'fpkkStatuses' => ProposalStatus::getValues(),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('FPKK/Create', [
            'fpkkAttachmentTemplate' => $this->fpkkCrudApplication->getFileLinkTemplateForm()
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function createHeadcount($id): Response
    {
        $id = (int) $id;
        $headcount = $this->fpkkCrudApplication->getCurrentYearHeadcount();
        $fpkk = $this->fpkkCrudApplication->find($id);
        $props = [
            'fpkkId' => $id,
            'fpkkBudget' => $fpkk->allocated_budget,
            'headcountsData' => $headcount ? $headcount : null,
        ];

        return Inertia::render('FPKK/Headcount/Create', $props);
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
        $currentPhase = null;
        $fpkkData = $this->fpkkCrudApplication->find($id);

        if ($fpkkData->status == ProposalStatus::FEEDBACK) {
            $currentPhase = $fpkkData->phases()->where('status', PhaseStatus::FEEDBACK)->first();
        } elseif ($fpkkData->status == ProposalStatus::APPROVAL || $fpkkData->status == ProposalStatus::PROCESS) {
            $currentPhase = $fpkkData->phases()->where('status', PhaseStatus::PENDING)->first();
        }

        $props = [
            'data' => new FpkkDetailResource($fpkkData),
            'logs' => $this->fpkkLogService->getFpkkLogs($id),
            'attachmentLogs' => $this->fpkkLogService->getFpkkAttachmentsHistory($id),
            'headcountData' => $fpkkData->headcount ? new HeadcountDetailResource($fpkkData->headcount) : null,
            'currentPhase' => $currentPhase ? new CurrentPhaseResource($currentPhase) : null,
            'reminder_logs' => ReminderLogResource::collection($fpkkData->reminderLogs()->get())->withoutWrapping(),
        ];

        return Inertia::render('FPKK/Detail', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit($id): Response
    {
        $data = $this->fpkkCrudApplication->find((int) $id);

        abort_if(!in_array($data->status, [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK]) && Auth::user()->role->name !== User::find($data->created_by)->role->name, 403);

        $props = [
            'data' => new FpkkEditResource($data),
            'proposals' => $this->fpkkCrudApplication->getProcessedProposals($data->proposal_id),
            'fpkkAttachmentTemplate' => $this->fpkkCrudApplication->getFileLinkTemplateForm()
        ];

        return Inertia::render('FPKK/Edit', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function editHeadcount($id): Response
    {
        $id = (int) $id;
        $fpkk = $this->fpkkCrudApplication->find($id);

        $props = [
            'data' => new HeadcountDetailResource(Headcount::where('fpkk_id', $id)->first()),
            'fpkk' => $fpkk,
        ];

        return Inertia::render('FPKK/Headcount/Edit', $props);
    }


    /**
     * Show approval page
     *
     * @param int $id
     * @return Response
     */
    public function decision($id): Response
    {
        $fpkkData = $this->fpkkCrudApplication->find((int) $id);
        $currentPhase = $fpkkData->phases()->where('status', PhaseStatus::PENDING)->first();
        if ($currentPhase == null) {
            abort_if($fpkkData->status !== ProposalStatus::APPROVAL, 403);
        } else {
            abort_if($currentPhase->role->id !== Auth::user()->role->id && $currentPhase->user_id !== Auth::user()->id, 403);
        }

        $props = [
            'fpkkData' => new FpkkDetailResource($fpkkData),
            'options' => ['Approve', 'Feedback'],
            'id' => (int) $id,
            'currentPhase' => new CurrentPhaseResource($currentPhase),
        ];

        return Inertia::render('FPKK/Approval', $props);
    }

    /**
     * Show revision page
     *
     * @param int $id
     * @return Response
     */
    public function revision($id): Response
    {
        return Inertia::render('FPKK/Revision', [
            'data' => new FpkkDetailResource($this->fpkkCrudApplication->find((int) $id)),
            'fpkkAttachmentTemplate' => $this->fpkkCrudApplication->getFileLinkTemplateForm()
        ]);
    }


    /**
     * Show headcount approval page
     *
     * @param int $id
     * @return Response
     */
    public function decisionHeadcount($id): Response
    {
        $props = [
            'options' => ['Approve', 'Feedback'],
            'id' => (int) $id
        ];

        return Inertia::render('FPKK/Headcount/Approval', $props);
    }

    /**
     * Show approval page
     *
     * @param int $id
     * @return Response
     */
    public function headcountDecision($id): Response
    {
        $props = [
            'options' => ['Approve', 'Feedback'],
            'id' => (int) $id
        ];

        return Inertia::render('FPKK/Approval', $props);
    }

    /**
     * Show upload final page
     *
     * @param int $id
     * @return Response
     */
    public function final($id): Response
    {
        $id = (int) $id;
        $props = [
            'id' => $id,
            'latestAttachmentPath' => $this->fpkkCrudApplication->getLatestAttachmentPath($id),
        ];

        return Inertia::render('FPKK/Final', $props);
    }

    /**
     * Action create new data
     *
     * @param FpkkCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(FpkkCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->fpkkCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/fpkks', 'Data fpkk berhasil di tambahkan dengan status ' . $request['status'] . ' fpkk');
    }

    /**
     * Action add headcount data
     *
     * @param AddHeadcountRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function addHeadcount(AddHeadcountRequest $request, $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $id = (int) $id;

        $this->fpkkCrudApplication->addHeadcount($request, $id);

        return ApplicationLayer::responseSuccess("/fpkks/{$id}", 'Data headcount berhasil ditambahkan');
    }

    /**
     * Action update exists data
     *
     * @param FpkkUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(FpkkUpdateRequest $request, $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $id = (int) $id;

        $this->fpkkCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess("/fpkks/{$id}", 'Data fpkk berhasil di perbaharui');
    }

    /**
     * Aksi ini untuk delete data
     *
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function delete($id): RedirectResponse|Redirector
    {
        $id = (int) $id;
        $currentProposalId = $this->fpkkCrudApplication->find($id)->proposal_id;
        $proposalData = Proposal::where('id', $currentProposalId)->first();

        $this->fpkkCrudApplication->delete($id, $proposalData);

        return ApplicationLayer::responseSuccess("/fpkks", "Data Fpkk berhasil di hapus");
    }

    /**
     * Aksi approval fpkk
     *
     * @param FpkkApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(FpkkApprovalRequest $request, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;

        if ($request->input('is_approve')) {
            $this->fpkkCrudApplication->approved($request, $id);
        } else {
            $this->fpkkCrudApplication->feedback($request, $id);
        }

        $label = $request->input('is_approve') ? 'disetujui' : 'dikembalikan';

        return ApplicationLayer::responseSuccess("/fpkks/{$id}", "Data fpkk berhasil di {$label}");
    }

    /**
     * Aksi approval memo penyaluran
     *
     * @param HeadcountApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function headcountApproval(HeadcountApprovalRequest $request, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;

        if ($request->input('is_approve')) {
            $this->fpkkCrudApplication->approvedHeadcount($id);
        } else {
            $this->fpkkCrudApplication->feedbackHeadcount($id, $request);
        }

        $responseSuccess = $request->input('is_approve') ? 'Data headcount berhasil di approve' : 'Feedback Headcount berhasil ditambahkan';

        return ApplicationLayer::responseSuccess("/fpkks/{$id}", $responseSuccess);
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param FpkkFinalUploadRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(FpkkFinalUploadRequest $request, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;

        $this->fpkkCrudApplication->finalUpload($request, $id);

        return ApplicationLayer::responseSuccess("/fpkks/{$id}", "Final upload memo penyaluran berhasil");
    }

    public function createAutosavePage($id): Response 
    {
        $data = $this->fpkkCrudApplication->find((int) $id);

        abort_if(!in_array($data->status, [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK]) && Auth::user()->role->name !== User::find($data->created_by)->role->name, 403);

        $props = [
            'data' => new FpkkEditResource($data),
            'proposals' => $this->fpkkCrudApplication->getProcessedProposals($data->proposal_id),
            'fpkkAttachmentTemplate' => $this->fpkkCrudApplication->getFileLinkTemplateForm()
        ];

        return Inertia::render('FPKK/CreateAutoSave', $props);
    }

    /**
     * Action create autosave
     *
     * @param FpkkCreateAutosaveRequest $request
     * @return JsonResponse
     */
    public function autosave(FpkkCreateAutosaveRequest $request): JsonResponse
    {
        $data = $this->fpkkCrudApplication->createOrUpdateAutosave($request);

        return ApplicationLayer::responseJsonSuccess((new FpkkDetailResource($data))->toArray($request));
    }
}
