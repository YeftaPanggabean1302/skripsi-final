<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Applications\SurveyApplication;
use App\Domain\Proposal\Enums\ConditionType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Proposal\Survey\SurveyProcessRequest;
use App\Http\Requests\Proposal\Survey\SurveyUpdateRequest;
use App\Http\Resources\Proposal\DetailResource;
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
            'proposal' => new DetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
        ]);
    }

    /**
     * Aksi submited saat proses FSA
     *
     * @param SurveyProcessRequest $request
     * @param int $proposal_id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     * @throws \Throwable
     */
    public function processSubmited(SurveyProcessRequest $request, int $proposal_id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->proposalCrudApplication->find($proposal_id);
        $this->surveyApplication->create($request->validated());

        if ($request->status == ProposalStatus::PROCESS) {
            // TODO: event send email to approval user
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

        return Inertia::render('Proposals/Surveys/Edit', [
            'download_template_fsa' => $this->surveyApplication->getFileLinkTemplateForm(),
            'proposal' => new DetailResource($proposal),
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
    public function update(SurveyUpdateRequest $request, int $proposal_id, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->proposalCrudApplication->find($proposal_id);
        $this->surveyApplication->find($id);
        $this->surveyApplication->update($id, $request->validated());

        if ($request->status == ProposalStatus::PROCESS) {
            // TODO: event send email to approval user
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Proses Survey berhasil diperbaharui');
    }
}
