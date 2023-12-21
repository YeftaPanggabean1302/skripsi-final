<?php

namespace App\Http\Resources\Proposal;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Resources\Json\JsonResource;

class EditResource extends JsonResource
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
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        return [
            'id' => $this->id,
            'proposal_number' => $this->proposal_number,
            'title' => $this->title,
            'stakeholder_institution' => $this->stakeholder?->institution,
            'stakeholder_proposer' => $this->stakeholder?->proposer,
            'stakeholder_id' => $this->stakeholder?->id,
            'beneficiary_id' => $this->beneficiary?->id,
            'beneficiary_company_name' => $this->beneficiary?->company_name,
            'number_of_beneficiary' => $this->number_of_beneficiary,
            'sector_id' => $this->sector_id,
            'sector_name' => $this->sector?->name,
            'location_id' => $this->location_id,
            'location_name' => $this->location ? "{$this->location->province} - {$this->location->village} - {$this->location->district} - {$this->location->city} - {$this->location->postal_code}" : null,
            'region' => $this->location?->region,
            'status' => $this->phase,
            'type' => $this->type,
            'description' => $this->description,
            'proposed_budget' => $this->proposed_budget,
            'approved_budget' => $this->approved_budget,
            'need_a_survey' => $this->need_a_survey,
            'is_draft' => $this->is_draft,
        ];
    }
}
