<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Applications\SurveyApplication;
use App\Domain\Proposal\Enums\ConditionType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Events\ApprovalEvent;
use App\Http\Controllers\Controller;
use App\Http\Requests\Proposal\Survey\SurveyApprovalRequest;
use App\Http\Requests\Proposal\Survey\SurveyFinalUploadRequest;
use App\Http\Requests\Proposal\Survey\SurveyProcessRequest;
use App\Http\Requests\Proposal\Survey\SurveyUpdateRequest;
use App\Http\Resources\Proposal\DetailResource as ProposalDetailResource;
use App\Http\Resources\Proposal\Survey\DetailResource as SurveyDetailResource;
use App\Http\Resources\Proposal\Survey\EditResource;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class SurveyController extends Controller
{
    public function __construct(
        private readonly SurveyApplication $surveyApplication,
        private readonly ProposalCrudApplication $proposalCrudApplication,
    )
    {
    }

    /**
     * Menampilkan halaman proses survey
     *
     * @param int $proposal_id
     * @return Response
     */
    public function process(int $proposal_id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);

        return Inertia::render('Proposals/Surveys/Process', [
            'download_template_survey' => $this->surveyApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
        ]);
    }

    /**
     * Aksi submited saat proses FSA
     *
     * @param SurveyProcessRequest $request
     * @param int $proposal_id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function processSubmited(SurveyProcessRequest $request, int $proposal_id): Redirector|RedirectResponse
    {
        $this->proposalCrudApplication->find($proposal_id);
        $survey = $this->surveyApplication->create($request->validated());

        if ($request->status == ProposalStatus::APPROVAL) {
            $this->surveyApplication->createNewApproval($proposal_id);
            event(new ApprovalEvent($survey, RoleList::TJSL_COORDINATOR));
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Proses Survey berhasil dibuat');
    }

    /**
     * Menampilkan halaman edit survey
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function edit(int $proposal_id, int $id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $survey = $this->surveyApplication->find($id);

        if ($survey->status !== ProposalStatus::DRAFT) {
            abort(403);
        }

        return Inertia::render('Proposals/Surveys/Edit', [
            'download_template_fsa' => $this->surveyApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
            'survey' => new EditResource($survey),
        ]);
    }

    /**
     * Aksi submited saat proses FSA
     *
     * @param SurveyUpdateRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function update(SurveyUpdateRequest $request, int $proposal_id, int $id): Redirector|RedirectResponse
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $survey = $this->surveyApplication->find($id);
        $this->surveyApplication->update($id, $request->validated());

        if ($request->status == ProposalStatus::APPROVAL) {
            $this->surveyApplication->createNewApproval($proposal->id);
            event(new ApprovalEvent($survey, RoleList::TJSL_COORDINATOR));
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Proses Survey berhasil diperbaharui');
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
        $survey = $this->surveyApplication->find($id);

        return Inertia::render('Proposals/Surveys/Show', [
            'download_template_survey' => $this->surveyApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
            'survey' => new SurveyDetailResource($survey),
            'approval_state_options' => convertToSelectOptions([ApprovalState::APPROVED, ApprovalState::REJECTED]),
        ]);
    }

    /**
     * Aksi approval
     *
     * @param SurveyApprovalRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(SurveyApprovalRequest $request, int $proposal_id, int $id): RedirectResponse|Redirector
    {
        $this->proposalCrudApplication->find($proposal_id);
        $this->surveyApplication->find($id);

        if ($request->input('approve') === ApprovalState::APPROVED) {
            $this->surveyApplication->approved($id);
        } else {
            $this->surveyApplication->rejected($id, $request->only('upload_file'));
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", "Proses Survey berhasil {$request->input('approve')}");
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param SurveyFinalUploadRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(SurveyFinalUploadRequest $request, int $proposal_id, int $id): RedirectResponse|Redirector
    {
        $this->surveyApplication->finalUpload($id, $request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", "Final upload survey berhasil");
    }
}
