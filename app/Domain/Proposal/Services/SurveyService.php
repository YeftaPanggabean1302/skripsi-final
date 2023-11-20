<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use App\Domain\Proposal\Models\Survey;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalPhaseType;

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
        'activities',
    ];

    public function __construct(private readonly Survey $survey)
    {
        parent::__construct($survey);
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
            if ($survey->proposal->is_draft) {
                $survey->update($attrSurveys);
                activityLogCustom($survey->status === ProposalStatus::DRAFT, $survey->proposal, 'Proses survey berhasil diperbaharui dengan status draft', 'updated');
            } else {
                activityLogCustom($survey->status === ProposalStatus::DONE, $survey->proposal, 'Proses survey berhasil diperbaharui', 'updated');
            }

            if (!empty($attrAttchment['upload_file'])) {
                $survey->attachments()->create($attrAttchment);
            }
        });
    }

    /**
     * Fungsi ini untuk mencari data berdasarkan proposal_id
     *
     * @param int $proposal_id
     * @return Model|Builder|Survey
     */
    public function findByProposalId(int $proposal_id): Model|Builder|Survey
    {
        return $this->survey->where('proposal_id', $proposal_id)->firstOrFail();
    }

    /**
     * Generate document rejected
     *
     * @param Survey $survey
     * @return string
     */
    public function generateDocumentRejected(Survey $survey, array $attributes): string
    {
        $filename = 'rejected_survey_' . time() . '.pdf';

        // create folder `surveys` if not exists
        File::ensureDirectoryExists(storage_path('app/public/surveys'));

        Pdf::loadView('proposal.pdf.rejected-document', [
            'rejected_number' => $attributes['rejected_number'],
            'stakeholder_proposer' => $survey->proposal->stakeholder->proposer,
            'stakeholder_institution' => $survey->proposal->stakeholder->institution,
            'stakeholder_address' => $survey->proposal->stakeholder->address,
            'stakeholder_phone_number' => $survey->proposal->stakeholder->phone1,
            'proposal_title' => $survey->proposal->title,
            'proposal_date' => $survey->proposal->created_at->translatedFormat('d F Y'),
        ])->save(storage_path('app/public/surveys/' . $filename));

        return $filename;
    }

    /**
     * Create new data with attachment with condition skip approval true or false
     *
     * @param array $attrSurveys
     * @param array $attrAttachment
     * @return Survey
     * @throws \Throwable
     */
    public function createWithSkipApproval(array $attrSurveys, array $attrAttachment): Survey
    {
        return DB::transaction(function () use ($attrSurveys, $attrAttachment) {
            return tap($this->survey->newModelInstance([
                'condition' => $attrSurveys['condition'],
                'status' => $attrSurveys['status'],
                'proposal_id' => $attrSurveys['proposal_id'],
            ]), function (Survey $instance) use ($attrSurveys, $attrAttachment) {
                // proses simpan ke survey
                activity()->disableLogging();
                $instance->save();
                activity()->enableLogging();

                // proses simpan attachment
                $instance->attachments()->create($attrAttachment);

                if ($instance->status === ProposalStatus::DONE) {
                    // proses update proposal setelah step survey
                    activity()->disableLogging();
                    $instance->proposal->update([
                        'phase' => ProposalPhaseType::ASSESSMENT
                    ]);

                    $instance->approvals()->create([
                        'state' => ApprovalState::APPROVED,
                        'approved_by' => Auth::id(),
                        'created_by' => Auth::id(),
                    ]);
                    activity()->enableLogging();

                    // proses create log & approval is approved
                    activityLogCustom($instance->status === ProposalStatus::DONE, $instance->proposal, 'Proses survey telah diterima', 'approved');
                } else {
                    // proses update log & approval is rejected
                    activity()->disableLogging();
                    $instance->proposal->update(['is_rejected' => true]);
                    $instance->approvals()->create([
                        'state' => ApprovalState::REJECTED,
                        'approved_by' => Auth::id(),
                        'created_by' => Auth::id(),
                    ]);
                    activity()->enableLogging();

                    // proses generate dokumen yang di tolak
                    if ($attrSurveys['with_rejected_document']) {
                        $filename = $this->generateDocumentRejected($instance, $attrSurveys);
                        $instance->approvals()->first()->attachment()->create([
                            'upload_file' => 'surveys/' . $filename,
                        ]);
                    }

                    // proses create log & approval is rejected
                    activityLogCustom($instance->status === ProposalStatus::REJECTED, $instance->proposal, 'Proses survey telah ditolak', 'rejected');
                }
            });
        });
    }
}
