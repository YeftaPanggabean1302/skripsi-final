<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\IAM\Applications\UserCrudApplication;
use App\Domain\Proposal\Applications\FsaApplication;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Enums\ConditionType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Proposal\FSA\FsaApprovalRequest;
use App\Http\Requests\Proposal\FSA\FsaFinalUploadRequest;
use App\Http\Requests\Proposal\FSA\FsaProcessRequest;
use App\Http\Requests\Proposal\FSA\FsaUpdateRequest;
use App\Http\Resources\Proposal\DetailResource as ProposalDetailResource;
use App\Http\Resources\Proposal\FSA\DetailResource as FsaDetailResource;
use App\Http\Resources\Proposal\FSA\EditResource;
use App\Listeners\SendNewFsaNotification;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class FsaController extends Controller
{
    public function __construct(
        private readonly FsaApplication $fsaApplication,
        private readonly ProposalCrudApplication $proposalCrudApplication,
        private readonly UserCrudApplication $userCrudApplication,
        private readonly SendNewFsaNotification $sendNewFsaNotification
    )
    {
    }

    /**
     * Menampilkan halaman proses FSA
     *
     * @param int $proposal_id
     * @return Response
     */
    public function process(int $proposal_id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);

        return Inertia::render('Proposals/Fsas/Process', [
            'download_template_fsa' => $this->fsaApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
        ]);
    }

    /**
     * Aksi submited saat proses FSA
     *
     * @param FsaProcessRequest $request
     * @param int $proposal_id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function processSubmited(FsaProcessRequest $request, int $proposal_id): RedirectResponse|Redirector
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $this->fsaApplication->create($request->validated());

        if ($request->status == ProposalStatus::PROCESS) {
            // TODO: event send email to approval user
            $this->sendNewFsaNotification->handleFsaNotif($proposal);

            $this->fsaApplication->createNewApproval($proposal_id);
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Proses FSA berhasil dibuat');
    }

    /**
     * Menampilkan halaman edit FSA
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function edit(int $proposal_id, int $id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $fsa = $this->fsaApplication->find($id);

        if ($fsa->status !== ProposalStatus::DRAFT) {
            abort(403);
        }

        return Inertia::render('Proposals/Fsas/Edit', [
            'download_template_fsa' => $this->fsaApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
            'fsa' => new EditResource($fsa),
        ]);
    }

    /**
     * Aksi submited saat proses FSA
     *
     * @param FsaUpdateRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function update(FsaUpdateRequest $request, int $proposal_id, int $id): RedirectResponse|Redirector
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $this->fsaApplication->find($id);
        $this->fsaApplication->update($id, $request->validated());

        if ($request->status == ProposalStatus::PROCESS) {
            // TODO: event send email to approval user
            $this->sendNewFsaNotification->handleFsaNotif($proposal);

            $this->fsaApplication->createNewApproval($proposal_id);

            $this->fsaApplication->createNewApproval($proposal_id);
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Proses FSA berhasil diperbaharui');
    }

    /**
     * Menampilkan halaman detail
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function show(int $proposal_id, int $id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $fsa = $this->fsaApplication->find($id);

        return Inertia::render('Proposals/Fsas/Show', [
            'download_template_fsa' => $this->fsaApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
            'fsa' => new FsaDetailResource($fsa),
            'approval_state_options' => convertToSelectOptions([ApprovalState::APPROVED, ApprovalState::REJECTED]),
        ]);
    }

    /**
     * Aksi approval
     *
     * @param FsaApprovalRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(FsaApprovalRequest $request, int $proposal_id, int $id): RedirectResponse|Redirector
    {
        $this->proposalCrudApplication->find($proposal_id);
        $this->fsaApplication->find($id);

        if ($request->input('approve') === ApprovalState::APPROVED) {
            $this->fsaApplication->approved($id);
        } else {
            $this->fsaApplication->rejected($id, $request->only('upload_file'));
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", "Proses FSA berhasil {$request->input('approve')}");
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param FsaFinalUploadRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(FsaFinalUploadRequest $request, int $proposal_id, int $id): RedirectResponse|Redirector
    {
        $this->fsaApplication->finalUpload($id, $request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", "Final upload FSA berhasil");
    }
}
