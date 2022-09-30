<?php

namespace App\Http\Controllers\Transaction;

use Inertia\Inertia;
use Inertia\Response;
use App\Domain\IAM\Models\Role;
use App\Shareds\ApplicationLayer;
use App\Domain\IAM\Enums\RoleList;
use Illuminate\Routing\Redirector;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\RedirectResponse;
use App\Http\Requests\DataTableRequest;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Requests\Transaction\Spm\SpmCreateRequest;
use App\Http\Requests\Transaction\Spm\SpmUpdateRequest;
use App\Http\Resources\Transaction\Spm\SpmEditResource;
use App\Http\Requests\Transaction\Spm\SpmApprovalRequest;
use App\Http\Resources\Transaction\Spm\SpmDetailResource;
use App\Http\Resources\Proposal\Fpkk\CurrentPhaseResource;
use App\Http\Resources\Transaction\Spm\SpmIndexCollection;
use App\Domain\Transaction\Applications\SpmCrudApplication;
use App\Domain\Transaction\Applications\SpmIndexApplication;
use App\Http\Requests\Transaction\Spm\SpmFinalUploadRequest;
use App\Domain\Proposal\Applications\ProposalCrudApplication;

class SpmController extends Controller
{
    public function __construct(
        private readonly SpmIndexApplication $spmIndexApplication,
        private readonly SpmCrudApplication $spmCrudApplication,
        private readonly ProposalCrudApplication $proposalCrudApplication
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

        return Inertia::render('Spm/Index', [
            'data' => ((new SpmIndexCollection($data->items))->additional(['meta' => $data->meta])),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('Spm/Create', [
            'proposals' => $this->spmCrudApplication->getFinalProposals(),
            'spmAttachmentTemplate' => $this->spmCrudApplication->getFileLinkTemplateForm()
        ]);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $currentPhase = null;
        $spmData = $this->spmCrudApplication->find($id);
        $proposalData = $this->proposalCrudApplication->find($spmData->proposal_id);
        if ($spmData->status == ProposalStatus::FEEDBACK) {
            $currentPhase = $spmData->phases()->where('status', PhaseStatus::FEEDBACK)->first();
        } elseif ($spmData->status == ProposalStatus::APPROVAL || $spmData->status == ProposalStatus::PROCESS) {
            $currentPhase = $spmData->phases()->where('status', PhaseStatus::PENDING)->first();
        }

        $props = [
            'data' => new SpmDetailResource($proposalData),
            'currentPhase' => $currentPhase ? new CurrentPhaseResource($currentPhase) : null,
        ];

        return Inertia::render('Spm/Detail', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $spmData = $this->spmCrudApplication->find($id);

        if (!$spmData->status == ProposalStatus::DRAFT || !$spmData->status == ProposalStatus::FEEDBACK) {
            abort(404);
        }

        $props = [
            'data' => new SpmEditResource($this->proposalCrudApplication->find($spmData->proposal_id)),
            'spmAttachmentTemplate' => $this->spmCrudApplication->getFileLinkTemplateForm()
        ];

        return Inertia::render('Spm/Edit', $props);
    }

    /**
     * Show approval page
     *
     * @param int $id
     * @return Response
     */
    public function decision(int $id): Response
    {
        $headFunctionRoleId = Role::where('name', RoleList::TJSL_FUNCTION_HEAD)->first()->id;
        $spmData = $this->spmCrudApplication->find($id);
        $currentPhase = null;

        if ($spmData->status == ProposalStatus::FEEDBACK) {
            $currentPhase = $spmData->phases()->where('status', PhaseStatus::FEEDBACK)->first();
        } elseif ($spmData->status == ProposalStatus::APPROVAL || $spmData->status == ProposalStatus::PROCESS) {
            $currentPhase = $spmData->phases()->where('status', PhaseStatus::PENDING)->first();
        }

        $directorUsers = Auth::user()->role_id == $headFunctionRoleId ? $this->spmCrudApplication->getDirectorUsers() : null;
        $props = [
            'id' => $id,
            'options' => ['Approve', 'Feedback'],
            'directorUsers' => $directorUsers,
            'currentPhase' => new CurrentPhaseResource($currentPhase),
        ];

        return Inertia::render('Spm/Approval', $props);
    }

    /**
     * Show revision page
     *
     * @param int $id
     * @return Response
     */
    public function revision(int $id): Response
    {
        $spmData = $this->spmCrudApplication->find($id);

        return Inertia::render('Spm/Revision', [
            'data' => new SpmDetailResource($spmData->proposal_id),
            'spmAttachmentTemplate' => $this->SpmCrudApplication->getFileLinkTemplateForm()
        ]);
    }

    /**
     * Show upload final page
     *
     * @param int $id
     * @return Response
     */
    public function final(int $id): Response
    {
        $props = [
            'id' => $id,
        ];

        return Inertia::render('Spm/Final', $props);
    }

    /**
     * Action create new data
     *
     * @param SpmCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(SpmCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->SpmCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/spms', 'Data Spm berhasil di tambahkan dengan status ' . $request['status'] . ' Spm');
    }

    /**
     * Action update exists data
     *
     * @param SpmUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(SpmUpdateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->SpmCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess("/spms/{$id}", 'Data Spm berhasil di perbaharui');
    }

    /**
     * Aksi approval Spm
     *
     * @param SpmApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(SpmApprovalRequest $request, int $id): RedirectResponse|Redirector
    {
        if ($request->input('is_approve')) {
            $this->SpmCrudApplication->approved($request, $id);
        } else {
            $this->SpmCrudApplication->feedback($request, $id);
        }

        return ApplicationLayer::responseSuccess("/spms/{$id}", 'Data Spm berhasil di approve');
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param SpmFinalUploadRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(SpmFinalUploadRequest $request, int $id): RedirectResponse|Redirector
    {
        $this->SpmCrudApplication->finalUpload($request, $id);

        return ApplicationLayer::responseSuccess("/spm/{$id}", "Final upload penyaluran memo berhasil");
    }

    /**
     * Action delete exists data
     *
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function delete(int $id): Redirector|RedirectResponse
    {
        $this->spmCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/spm', 'Data proposal berhasil di hapus');
    }
}
