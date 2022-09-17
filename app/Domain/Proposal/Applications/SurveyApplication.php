<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Survey;
use App\Domain\Proposal\Services\SurveyService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class SurveyApplication
{
    public function __construct(
        private readonly TemplateFormService $templateFormService,
        private readonly SurveyService $surveyService,
    )
    {
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama Survey
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::FIELD_SURVEY);
        $attachment = $templateForm->attachments->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
    }

    /**
     * Create new data from request
     *
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function create(array $attributes): void
    {
        $attributes = collect($attributes);

        $this->surveyService->createWithAttachment(
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Get data by ID
     *
     * @param int $id
     * @return Model|Survey
     */
    public function find(int $id): Model|Survey
    {
        return $this->surveyService->findById($id);
    }

    /**
     * Update data from request
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(int $id, array $attributes): void
    {
        $attributes = collect($attributes);

        $this->surveyService->updateWithAttachment(
            $this->find($id),
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param int $proposal_id
     * @return void
     */
    public function createNewApproval(int $proposal_id): void
    {
        $survey = $this->surveyService->findByProposalId($proposal_id);
        $survey->approvals()->create([
            'state' => ApprovalState::PENDING,
            'created_by' => $survey->created_by,
        ]);
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di setujui
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function approved(int $id): void
    {
        DB::transaction(function () use ($id) {
            $survey = $this->find($id);

            $survey->update(['status' => ProposalStatus::UPLOAD]);

            $survey->proposal->update(['phase' => ProposalPhaseType::UPLOAD_FINAL]);

            $survey->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            return $survey;
        });
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di tolak
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function rejected(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {
            $survey = $this->find($id);

            $survey->update(['status' => ApprovalState::REJECTED]);

            $survey->proposal->update(['is_rejected' => true]);

            $survey->approvals()->update([
                'state' => ApprovalState::REJECTED,
                'approved_by' => Auth::id(),
            ]);

            $survey->approvals()->first()->attachment()->create(collect($attributes)->only('upload_file')->toArray());

            return $survey;
        });
    }

    /**
     * Fungsi ini untuk menjalankan update final upload
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function finalUpload(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {
            $survey = $this->find($id);

            $survey->update(['status' => ProposalStatus::DONE]);

            $survey->proposal->update(['phase' => ProposalPhaseType::ASSESSMENT]);

            if (!empty($attributes['upload_file'])) {
                $survey->attachments()->create($attributes);
            }

            return $survey;
        });
    }
}
