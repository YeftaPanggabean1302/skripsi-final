<?php

namespace App\Http\Resources\Proposal;

use Illuminate\Support\Str;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Survey;
use Spatie\Activitylog\Models\Activity;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Enums\ProposalType;
use Illuminate\Contracts\Support\Arrayable;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\ActivityLog\Traits\HasActivities;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Collection as SupportCollection;
use App\Http\Resources\Common\Attachment\AttachmentResource;
use App\Http\Resources\Notification\ReminderLog\ReminderLogArrayResource;

/**
 * @method Survey survey()
 * @method Fsa fsa()
 * @method Activity activities()
 * @method Assessment assessment()
 */
class DetailResource extends JsonResource
{
    use HasActivities;

    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = null;

    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        return [
            'id' => $this->id,
            'proposal_number' => $this->proposal_number,
            'title' => $this->title,
            'stakeholder_institution' => $this->stakeholder?->institution ?? '-',
            'stakeholder_proposer' => $this->stakeholder?->proposer ?? '-',
            'beneficiary_company_name' => $this->beneficiary?->company_name ?? '-',
            'beneficiary_address' => $this->beneficiary?->address ?? '-',
            'number_of_beneficiary' => $this->number_of_beneficiary,
            'sector_name' => $this->sector?->name ?? '-',
            'location_province' => $this->location?->province,
            'status' => $this->is_draft ? 'Draft' : 'Proses ' . $this->phase,
            'phase' => $this->phase,
            'type' => $this->type,
            'description' => $this->description,
            'proposed_budget' => $this->proposed_budget,
            'approved_budget' => $this->approved_budget,
            'need_a_survey' => $this->need_a_survey,
            'is_draft' => $this->is_draft,
            'is_rejected' => $this->is_rejected,
            'created_by_name' => $this->createdBy->name,
            'created_at' => $this->created_at->format('d-m-Y'),
            'updated_at' => $this->updated_at->format('d-m-Y'),
            'url_type_tjsl' => $this->type === ProposalType::TJSL ? $this->urlTypeTjsl() : null,
            'url_type_smi_share' => $this->type === ProposalType::SMI_SHARE ? $this->urlTypeSmiShare() : null,
            'activities' => $this->whenLoaded('activities', $this->collectionActivites()),
            'url_file_fsa' => $this->urlFileFsa(),
            'url_file_survey' => $this->urlFileSurvey(),
            'url_file_assessment' => $this->urlFileAssessment(),
            'status_fsa' => optional($this->fsa)->status,
            'status_survey' => optional($this->survey)->status,
            'status_assessment' => optional($this->assessment)->status,
            'assessment_feedback' => $this->getAssessmentFeedback(),
            'attachments' => AttachmentResource::collection($this->allAttachments()),
            'reminder_logs' => ReminderLogArrayResource::collection($this->reminderLogs()),
            'stage_options' => $this->getStageOptions(),
        ];
    }

    /**
     * Define stage options for proposal is done status
     *
     * @return array
     */
    private function getStageOptions(): array
    {
        $fsa = $this->fsa()->first();
        $survey = $this->survey()->first();
        $assessment = $this->assessment()->first();

        return collect([
            ...[$fsa ? [
                'label' => ProposalPhaseType::FSA,
                'value' => route('proposals.fsa.edit', ['proposal_id' => $this->id, 'id' => $fsa->id]),
            ] : []],
            ...[$survey ? [
                'label' => Str::title(ProposalPhaseType::SURVEY),
                'value' => route('proposals.survey.edit', ['proposal_id' => $this->id, 'id' => $survey->id]),
            ] : []],
            ...[$assessment ? [
                'label' => Str::title(ProposalPhaseType::ASSESSMENT),
                'value' => route('proposals.assessment.edit', ['proposal_id' => $this->id, 'id' => $assessment->id]),
            ] : []]
        ])->filter()->values()->toArray();
    }

    /**
     * Get url by type TJSL
     *
     * @return string|null
     */
    private function urlTypeTjsl(): ?string
    {
        $fsa = $this->fsa()->first();
        $survey = $this->survey()->first();
        $assessment = $this->assessment()->first();

        if ($fsa && $fsa->status !== ProposalStatus::DONE && $this->phase == ProposalPhaseType::FSA) {
            $url = route('proposals.fsa.process', ['proposal_id' => $this->id, 'id' => $fsa->id]);
        } elseif ($survey && $survey->status !== ProposalStatus::DONE && $this->need_a_survey && $this->phase == ProposalPhaseType::SURVEY) {
            $url = route('proposals.survey.process', ['proposal_id' => $this->id, 'id' => $survey->id]);
        } elseif ($this->need_a_survey && $this->phase == ProposalPhaseType::SURVEY) {
            $url = route('proposals.survey.process', ['proposal_id' => $this->id]);
        } elseif ($assessment && $assessment->status !== ProposalStatus::DONE && $this->phase == ProposalPhaseType::ASSESSMENT) {
            $url = route('proposals.assessment.process', ['proposal_id' => $this->id, 'id' => $assessment->id]);
        } elseif ($this->phase == ProposalPhaseType::ASSESSMENT) {
            $url = route('proposals.assessment.process', ['proposal_id' => $this->id]);
        } else {
            $url = route('proposals.fsa.process', ['proposal_id' => $this->id]);
        }

        return $url;
    }

    /**
     * Get url by type SMI_Share
     *
     * @return string|null
     */
    private function urlTypeSmiShare(): ?string
    {
        $survey = $this->survey()->first();
        $assessment = $this->assessment()->first();

        if ($survey && $survey->status !== ProposalStatus::DONE && $this->phase == ProposalPhaseType::SURVEY) {
            $url = route('proposals.survey.process', ['proposal_id' => $this->id, 'id' => $survey->id]);
        } elseif ($assessment && $assessment->status !== ProposalStatus::DONE && $this->phase == ProposalPhaseType::ASSESSMENT) {
            $url = route('proposals.assessment.process', ['proposal_id' => $this->id, 'id' => $assessment->id]);
        } elseif ($this->phase == ProposalPhaseType::ASSESSMENT) {
            $url = route('proposals.assessment.process', ['proposal_id' => $this->id]);
        } else {
            $url = route('proposals.survey.process', ['proposal_id' => $this->id]);
        }

        return $url;
    }

    /**
     * Get url file FSA
     *
     * @return AttachmentResource|null
     */
    public function urlFileFsa(): ?AttachmentResource
    {
        $fsa = $this->fsa()->where('status', ProposalStatus::DONE)->first();

        return $fsa ? new AttachmentResource($fsa->attachments()->latest()->first()) : null;
    }

    /**
     * Get url file Survey
     *
     * @return AttachmentResource|null
     */
    public function urlFileSurvey(): ?AttachmentResource
    {
        $survey = $this->survey()->where('status', ProposalStatus::DONE)->first();

        return $survey ? new AttachmentResource($survey->attachments()->latest()->first()) : null;
    }

    /**
     * Get url file Assessment
     *
     * @return AttachmentResource|null
     */
    public function urlFileAssessment(): ?AttachmentResource
    {
        $assessment = $this->assessment()->where('status', ProposalStatus::DONE)->first();

        return $assessment ? new AttachmentResource($assessment->attachments()->latest()->first()) : null;
    }

    /**
     * Get assessment feedback notes
     *
     * @return string|null
     */
    public function getAssessmentFeedback(): ?string
    {
        $assessment = $this->assessment()
            ->with('approvals')
            ->has('approvals')
            ->whereHas('approvals', fn ($query) => $query->where('state', ApprovalState::FEEDBACK))
            ->first();

        return $assessment?->approvals->first()->notes;
    }

    /**
     * Get all attachments in fsa
     *
     * @return SupportCollection
     */
    private function attachmentsFsa(): ?SupportCollection
    {
        $fsa = $this->fsa()->first()?->attachments()->get();
        $approvals = $this->fsa()->first()?->approvals()->first()?->attachment()->get();

        return collect($fsa)->merge($approvals);
    }

    /**
     * Get all attachments in survey
     *
     * @return SupportCollection
     */
    private function attachmentsSurvey(): ?SupportCollection
    {
        $surveys = $this->survey()->first()?->attachments()->get();
        $approvals = $this->survey()->first()?->approvals()->first()?->attachment()->get();

        return collect($surveys)->merge($approvals);
    }

    /**
     * Get newest assessment attachment
     *
     * @return \App\Domain\Common\Models\Attachment|null
     */
    private function getNewestAttachmentAssessment(): ?\App\Domain\Common\Models\Attachment
    {
        $assessment = $this->assessment()->first();

        if (empty($assessment)) {
            return null;
        }

        $attachments = $assessment->attachments()->get();
        $newestAttachment = $assessment->status === ProposalStatus::DONE
            ? $attachments->get(1)
            : $attachments->get(0);

        if (empty($newestAttachment)) {
            return null;
        }

        $newestAttachment->version = $assessment->status === ProposalStatus::DONE
            ? $attachments->count() - 2
            : $attachments->count() - 1 ?? 0;

        return $newestAttachment;
    }

    /**
     * Get final assessment attachment
     *
     * @return \App\Domain\Common\Models\Attachment|null
     */
    private function getFinalAttachmentAssessment(): ?\App\Domain\Common\Models\Attachment
    {
        $assessment = $this->assessment()->first();

        if (isset($assessment) && $assessment->status === ProposalStatus::DONE) {
            return $assessment->attachments()->latest()->first();
        }

        return null;
    }

    /**
     * Merge fsa, survey and assessment to all merge
     *
     * @return array
     */
    private function reminderLogs(): array
    {
        $fsa = $this->fsa?->reminderLogs()->get();
        $survey = $this->survey?->reminderLogs()->get();
        $assessment = $this->assessment?->reminderLogs()->get();

        return collect($assessment)->merge($survey)->merge($fsa)->toArray();
    }

    /**
     * Define all attachments in fsa survey and assessment
     *
     * @return SupportCollection|null
     */
    private function allAttachments(): ?SupportCollection
    {
        $attachments = $this->attachmentsFsa()
            ->merge($this->attachmentsSurvey())
            ->merge($this->assessment()->first()?->approvals()->first()?->attachment()->get());

        if ($newestAssessmentAttachment = $this->getNewestAttachmentAssessment()) {
            $attachments->push($newestAssessmentAttachment);
        }

        if ($finalAssessmentAttachment = $this->getFinalAttachmentAssessment()) {
            $attachments->push($finalAssessmentAttachment);
        }

        return $attachments->sortByDesc('id');
    }
}
