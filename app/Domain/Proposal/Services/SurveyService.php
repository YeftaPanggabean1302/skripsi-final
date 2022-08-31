<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Survey;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class SurveyService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachments',
        'proposal',
        'approvals',
    ];

    public function __construct(private readonly Survey $survey)
    {
        parent::__construct($survey);
    }

    /**
     * Create new data with attachment
     *
     * @param array $attrSurveys
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function createWithAttachment(array $attrSurveys, array $attrAttchment): void
    {
        DB::transaction(function () use ($attrSurveys, $attrAttchment) {
            $this->survey->fill($attrSurveys)->saveOrFail();
            $this->survey->attachments()->create($attrAttchment);
        });
    }

    /**
     * Update data with attachment
     *
     * @param Survey $survey
     * @param array $attrSurveys
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Survey $survey, array $attrSurveys, array $attrAttchment): void
    {
        DB::transaction(function () use ($survey, $attrSurveys, $attrAttchment) {
            $survey->fill($attrSurveys)->updateOrFail();

            if (count($attrAttchment) > 0) {
                $survey->attachments()->create($attrAttchment);
            }
        });
    }

    /**
     * Fungsi ini untuk mencari data berdasarkan proposal_id
     *
     * @param int $proposal_id
     * @return Builder|Survey
     */
    public function findByProposalId(int $proposal_id): Builder|Survey
    {
        return $this->survey->where('proposal_id', $proposal_id);
    }

    /**
     * Fungsi ini untuk update data yang di setujui
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function approved(int $id): void
    {
        DB::transaction(function () use ($id) {
            $survey = $this->survey->findOrFail($id);

            $survey->update(['status' => ProposalStatus::DONE]);

            $survey->proposal->update([
                'phase' => $survey->proposal->need_a_survey
                    ? ProposalPhaseType::SURVEY
                    : ProposalPhaseType::ASSESSMENT,
            ]);

            $survey->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            return $survey;
        });
    }

    /**
     * Fungsi ini untuk update data yang di tolak
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function rejected(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {
            $survey = $this->survey->findOrFail($id);

            $survey->update(['status' => ApprovalState::REJECTED]);

            $survey->proposal->update(['is_rejected' => true]);

            $survey->approvals()->update([
                'state' => ApprovalState::REJECTED,
                'approved_by' => Auth::id(),
            ]);

            $survey->approvals()->attachment()->create(collect($attributes)->only('upload_file')->toArray());

            return $survey;
        });
    }
}
