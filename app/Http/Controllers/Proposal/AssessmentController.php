<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Applications\AssessmentApplication;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Enums\HandoverMethod;
use App\Domain\Proposal\Enums\HandoverType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Proposal\Assessment\AssessmentProcessRequest;
use App\Http\Requests\Proposal\Assessment\AssessmentUpdateRequest;
use App\Http\Resources\Proposal\Assessment\DetailResource as AssessmentDetailResource;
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
            'approval_state_options' => convertToSelectOptions([ApprovalState::APPROVED, ApprovalState::REJECTED]),
            'is_exists' => $proposal->assessment()->exists(),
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
            'proposal' => new ProposalDetailResource($proposal),
            'assessment' => new AssessmentDetailResource($assessment),
        ]);
    }
}
