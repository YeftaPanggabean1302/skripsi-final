<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Applications\AssessmentApplication;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Enums\HandoverMethod;
use App\Domain\Proposal\Enums\HandoverType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\Proposal\Assessment\DetailResource as AssessmentDetailResource;
use App\Http\Resources\Proposal\DetailResource as ProposalDetailResource;
use Illuminate\Http\Request;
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

    public function processSubmited(Request $request)
    {
        //
    }

    public function edit(int $proposal_id, int $id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $assessment = $this->assessmentApplication->find($id);

        if ($assessment->status !== ProposalStatus::DRAFT) {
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

    public function update(Request $request, int $proposal_id, int $id)
    {
        //
    }

    public function show(int $proposal_id, int $id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $assessment = $this->assessmentApplication->find($id);

        return Inertia::render('Proposals/Assessments/Show', [
            'download_template_assessment' => $this->assessmentApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'assessment' => new AssessmentDetailResource($assessment),
            'approval_state_options' => convertToSelectOptions([ApprovalState::APPROVED, ApprovalState::REJECTED]),
        ]);
    }

    public function approval(Request $request, int $proposal_id, int $id)
    {
        //
    }

    public function revision(Request $request, int $proposal_id, int $id)
    {
        //
    }

    public function finalUpload(Request $request, int $proposal_id, int $id)
    {
        //
    }
}
