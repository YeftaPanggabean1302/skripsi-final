<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Applications\SurveyApplication;
use App\Domain\Proposal\Enums\ConditionType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Controllers\Controller;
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
    ) {
    }

    /**
     * Menampilkan halaman proses survey
     *
     * @param int $proposal_id
     * @return Response
     */
    public function process($proposal_id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);

        return Inertia::render('Proposals/Surveys/Process', [
            'download_template_survey' => $this->surveyApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
            'approval_state_options' => convertToSelectOptions([ApprovalState::APPROVED, ApprovalState::REJECTED]),
            'is_exists' => $proposal->survey()->exists(),
        ]);
    }

    /**
     * Aksi submited saat proses Survey with condition skip approval
     *
     * @param SurveyProcessRequest $request
     * @param int $proposal_id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function processSubmited(SurveyProcessRequest $request, $proposal_id): Redirector|RedirectResponse
    {
        $proposal_id = (int) $proposal_id;
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        if ($proposal->survey()->exists()) {
            return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Gagal menyimpan data survey karena proses survey pada proposal tersebut telah dilakukan');
        }

        $this->surveyApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Proses Survey berhasil dibuat');
    }

    /**
     * Menampilkan halaman edit survey
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function edit($proposal_id, $id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);
        $survey = $this->surveyApplication->find((int) $id);
        abort_if(!in_array($survey->status, [ProposalStatus::DRAFT, ProposalStatus::DONE]), 403);

        return Inertia::render('Proposals/Surveys/Edit', [
            'download_template_fsa' => $this->surveyApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
            'survey' => new EditResource($survey),
            'approval_state_options' => convertToSelectOptions([ApprovalState::APPROVED, ApprovalState::REJECTED]),
            'is_exists' => $proposal->survey()->whereNotIn('status', [ProposalStatus::DONE, ProposalStatus::DRAFT])->exists(),
        ]);
    }

    /**
     * Aksi submited saat proses Survey
     *
     * @param SurveyUpdateRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function update(SurveyUpdateRequest $request, $proposal_id, $id): Redirector|RedirectResponse
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);
        if (!in_array($proposal->survey->status, [ProposalStatus::DRAFT, ProposalStatus::DONE])) {
            return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Gagal memperbaharui data survey karena data sedang dalam proses persetujuan');
        }
        $this->surveyApplication->update((int) $id, $request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Proses Survey berhasil diperbaharui');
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
        $survey = $this->surveyApplication->find((int) $id);

        return Inertia::render('Proposals/Surveys/Show', [
            'download_template_survey' => $this->surveyApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
            'survey' => new SurveyDetailResource($survey),
        ]);
    }
}
