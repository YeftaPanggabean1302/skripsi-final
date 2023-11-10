<?php

namespace App\Http\Resources\Proposal;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Carbon;

class IndexResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  Request  $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'proposal_number' => $this->proposal_number,
            'stakeholder_institution' => $this->stakeholder_institution,
            'stakeholder_proposer' => $this->stakeholder_proposer,
            'beneficiary_company_name' => $this->beneficiary_company_name,
            'location_province' => $this->location_province,
            'phase' => $this->phase,
            'status_fsa' => $this->fsas_status,
            'status_survey' => $this->surveys_status,
            'status_assessment' => $this->assessments_status,
            'is_rejected' => $this->is_rejected,
            'is_draft' => $this->is_draft,
            'type' => $this->type,
            'created_at' => Carbon::parse($this->created_at)->format('dmY'),
            'year' => Carbon::parse($this->created_at)->format('Y'),
        ];
    }
}
