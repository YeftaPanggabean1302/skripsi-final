<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Applications\AssessmentApplication;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Enums\HandoverMethod;
use App\Domain\Proposal\Enums\HandoverType;
use App\Domain\Proposal\Enums\ProposalStatus;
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
        private readonly AssessmentApplication   $assessmentApplication,
        private readonly ProposalCrudApplication $proposalCrudApplication,
    ) {
    }

    /**
     * Menampilkan halaman form proses assessment
     *
     * @param int $proposal_id
     * @return Response
     */
    public function process($proposal_id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);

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
    public function processSubmited(AssessmentProcessRequest $request, $proposal_id)
    {
        $proposal_id = (int) $proposal_id;
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        if ($proposal->assessment()->exists()) {
            return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Gagal menyimpan data assessment karena sudah ada');
        }
        $this->assessmentApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Proses assessment berhasil dibuat');
    }

    /**
     * Menampilkan halaman edit assessment
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function edit($proposal_id, $id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);
        $assessment = $this->assessmentApplication->find((int) $id);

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
    public function update(AssessmentUpdateRequest $request, $proposal_id, $id): Redirector|RedirectResponse
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);
        if ($proposal->assessment->status === ProposalStatus::APPROVAL) {
            return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Gagal memperbaharui data assessment karena data sedang dalam proses persetujuan');
        }
        $this->assessmentApplication->update((int) $id, $request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Proses assessment berhasil diperbaharui');
    }

    /**
     * Menampilkan halaman detail
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function show($proposal_id, $id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);
        $assessment = $this->assessmentApplication->find((int) $id);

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
    public function approval(AssessmentApprovalRequest $request, $proposal_id, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;
        $proposal_id = (int) $proposal_id;

        $this->proposalCrudApplication->find($proposal_id);

        if ($request->input('approve') === ApprovalState::APPROVED) {
            $this->assessmentApplication->approved($id);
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
    public function feedback($proposal_id, $id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);
        $assessment = $this->assessmentApplication->find((int) $id);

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
    public function processFeedback(AssessmentFeedbackRequest $request, $proposal_id, $id)
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);
        $this->assessmentApplication->processRevision((int) $id, $request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Proses revisi assessment berhasil diperbaharui');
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
    public function finalUpload(AssessmentFinalUploadRequest $request, $proposal_id, $id): RedirectResponse|Redirector
    {
        $proposal_id = (int) $proposal_id;
        $this->assessmentApplication->finalUpload((int) $id, $request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", "Final upload assessment berhasil");
    }
}
