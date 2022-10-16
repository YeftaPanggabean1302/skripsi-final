<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\Proposal\Applications\AssessmentApplication;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Enums\HandoverMethod;
use App\Domain\Proposal\Enums\HandoverType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Events\ApprovalEvent;
use App\Http\Controllers\Controller;
use App\Http\Requests\Proposal\Assessment\AssessmentApprovalRequest;
use App\Http\Requests\Proposal\Assessment\AssessmentFeedbackRequest;
use App\Http\Requests\Proposal\Assessment\AssessmentFinalUploadRequest;
use App\Http\Requests\Proposal\Assessment\AssessmentProcessRequest;
use App\Http\Requests\Proposal\Assessment\AssessmentUpdateRequest;
use App\Http\Resources\Proposal\Assessment\DetailResource as AssessmentDetailResource;
use App\Http\Resources\Proposal\Assessment\FeedbackResource;
use App\Http\Resources\Proposal\DetailResource as ProposalDetailResource;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class AssessmentController extends Controller
{
    public function __construct(
        private readonly AssessmentApplication $assessmentApplication,
        private readonly ProposalCrudApplication $proposalCrudApplication,
    )
    {
    }

    /**
     * Menampilkan halaman form proses assessment
     *
     * @param int $proposal_id
     * @return Response
     */
    public function process(int $proposal_id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);

        return Inertia::render('Proposals/Assessments/Process', [
            'download_template_assessment' => $this->assessmentApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'handover_types' => convertToSelectOptions(HandoverType::getValues()),
            'handover_methods' => convertToSelectOptions(HandoverMethod::getValues()),
        ]);
    }

    /**
     * Aksi submited saat proses assessment
     *
     * @param AssessmentProcessRequest $request
     * @param int $proposal_id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function processSubmited(AssessmentProcessRequest $request, int $proposal_id)
    {
        $this->proposalCrudApplication->find($proposal_id);
        $assessment = $this->assessmentApplication->create($request->validated());

        if ($request->status == ProposalStatus::APPROVAL) {
            $this->assessmentApplication->updateOrCreateApproval($proposal_id);
            event(new ApprovalEvent($assessment, RoleList::TJSL_COORDINATOR));
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Proses assessment berhasil dibuat');
    }

    /**
     * Menampilkan halaman edit assessment
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function edit(int $proposal_id, int $id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $assessment = $this->assessmentApplication->find($id);

        if (!in_array($assessment->status, [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK])) {
            abort(404);
        }

        return Inertia::render('Proposals/Assessments/Edit', [
            'download_template_assessment' => $this->assessmentApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'handover_types' => convertToSelectOptions(HandoverType::getValues()),
            'handover_methods' => convertToSelectOptions(HandoverMethod::getValues()),
            'assessment' => new AssessmentDetailResource($assessment),
        ]);
    }

    /**
     * Aksi submited saat update proses assessment
     *
     * @param AssessmentUpdateRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function update(AssessmentUpdateRequest $request, int $proposal_id, int $id): Redirector|RedirectResponse
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $assessment = $this->assessmentApplication->find($id);
        $this->assessmentApplication->update($id, $request->validated());

        if ($request->status == ProposalStatus::APPROVAL) {
            $this->assessmentApplication->updateOrCreateApproval($proposal->id);
            event(new ApprovalEvent($assessment, RoleList::TJSL_COORDINATOR));
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Proses assessment berhasil diperbaharui');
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
        $assessment = $this->assessmentApplication->find($id);

        return Inertia::render('Proposals/Assessments/Show', [
            'download_template_assessment' => $this->assessmentApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'assessment' => new AssessmentDetailResource($assessment),
            'approval_state_options' => convertToSelectOptions([ApprovalState::APPROVED, ApprovalState::REJECTED, ApprovalState::FEEDBACK]),
        ]);
    }

    /**
     * Aksi approval
     *
     * @param AssessmentApprovalRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(AssessmentApprovalRequest $request, int $proposal_id, int $id): RedirectResponse|Redirector
    {
        $this->proposalCrudApplication->find($proposal_id);
        $assessment = $this->assessmentApplication->find($id);

        if ($request->input('approve') === ApprovalState::APPROVED) {
            $this->assessmentApplication->approved($id);
            if ($phase = $assessment->phases()->notApproved()->first()) {
                event(new ApprovalEvent($assessment, $phase->role->name));
            }
        } elseif ($request->input('approve') === ApprovalState::REJECTED) {
            $this->assessmentApplication->rejected($id, $request->only('upload_file'));
        } elseif ($request->input('approve') === ApprovalState::FEEDBACK) {
            $this->assessmentApplication->feedback($id, $request->only('notes'));
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", "Proses assessment berhasil {$request->input('approve')}");
    }

    /**
     * Menampilkan halaman revisi assessment
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function feedback(int $proposal_id, int $id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $assessment = $this->assessmentApplication->find($id);

        if ($assessment->status !== ApprovalState::FEEDBACK) {
            abort(404);
        }

        return Inertia::render('Proposals/Assessments/Feedback', [
            'download_template_assessment' => $this->assessmentApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'handover_types' => convertToSelectOptions(HandoverType::getValues()),
            'handover_methods' => convertToSelectOptions(HandoverMethod::getValues()),
            'assessment' => new FeedbackResource($assessment),
        ]);
    }

    /**
     * Aksi submited saat update proses feedback assessment
     *
     * @param AssessmentFeedbackRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function processFeedback(AssessmentFeedbackRequest $request, int $proposal_id, int $id)
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $assessment = $this->assessmentApplication->find($id);
        $this->assessmentApplication->update($id, $request->validated());

        if ($request->status == ProposalStatus::PROCESS) {
            $this->assessmentApplication->updateOrCreateApproval($proposal->id);
            if ($phase = $assessment->phases()->notApproved()->first()) {
                event(new ApprovalEvent($assessment, $phase->role->name));
            }
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Proses assessment feedback berhasil diperbaharui');
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param AssessmentFinalUploadRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(AssessmentFinalUploadRequest $request, int $proposal_id, int $id): RedirectResponse|Redirector
    {
        $this->assessmentApplication->finalUpload($id, $request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", "Final upload assessment berhasil");
    }
}
