<?php

namespace App\Http\Resources\Proposal;

use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalType;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @method \App\Domain\Proposal\Models\Survey survey()
 * @method \App\Domain\Proposal\Models\Fsa fsa()
 * @method \Spatie\Activitylog\Models\Activity activities()
 */
class DetailResource extends JsonResource
{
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
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|\Illuminate\Contracts\Support\Arrayable
    {
        return [
            'id' => $this->id,
            'proposal_number' => $this->proposal_number,
            'title' => $this->title,
            'stakeholder_name' => null,
            'stakeholder_proposer' => null,
            'beneficiary_company_name' => $this->beneficiary->company_name,
            'number_of_beneficiary' => $this->number_of_beneficiary,
            'sector_name' => $this->sector->name,
            'location_province' => $this->location->province,
            'status' => 'Proses ' . $this->phase,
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
            'url_to_fsa' => $this->urlToFsa(),
            'url_to_survey' => $this->urlToSurvey(),
            // TODO: sementara general dulu, sambil melihat kebutuhan dari FE untuk respon activity_log
            'activities' => $this->activities()->get(),
        ];
    }

    /**
     * Get Url to fsa
     *
     * @return string|null
     */
    private function urlToFsa(): ?string
    {
        if ($this->type !== ProposalType::TJSL) {
            return null;
        }

        $fsa = $this->fsa()->statusNotDone()->first();
        $survey = $this->survey()->statusNotDone()->first();

        if ($fsa && in_array($this->phase, [ProposalPhaseType::FSA, ProposalPhaseType::UPLOAD_FINAL])) {
            $url = route('proposals.fsa.show', ['proposal_id' => $this->id, 'id' => $fsa->id]);
        } elseif ($this->need_a_survey && in_array($this->phase, [ProposalPhaseType::SURVEY, ProposalPhaseType::UPLOAD_FINAL])) {
            if ($survey) {
                $url = route('proposals.survey.show', ['proposal_id' => $this->id, 'id' => $survey->id]);
            } else {
                $url = route('proposals.survey.process', ['proposal_id' => $this->id]);
            }
        } else {
            $url = route('proposals.fsa.process', ['proposal_id' => $this->id]);
        }

        return $url;
    }

    /**
     * Get Url to survey
     *
     * @return string|null
     */
    private function urlToSurvey(): ?string
    {
        if ($this->type !== ProposalType::SMI_SHARE) {
            return null;
        }

        $survey = $this->survey()->statusNotDone()->first();

        if ($survey && in_array($this->phase, [ProposalPhaseType::SURVEY, ProposalPhaseType::UPLOAD_FINAL])) {
            $url = route('proposals.survey.show', ['proposal_id' => $this->id, 'id' => $survey->id]);
        } else {
            $url = route('proposals.survey.process', ['proposal_id' => $this->id]);
        }

        return $url;
    }
}
