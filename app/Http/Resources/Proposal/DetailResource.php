<?php

namespace App\Http\Resources\Proposal;

use Illuminate\Http\Resources\Json\JsonResource;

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
            'beneficary_company_name' => null,
            'number_of_beneficary' => $this->number_of_beneficary,
            'sector_name' => $this->sector->name,
            'location_province' => $this->location->province,
            'status' => 'Proses ' . $this->phase,
            'type' => $this->type,
            'description' => $this->description,
            'proposed_budget' => $this->proposed_budget,
            'approved_budget' => $this->approved_budget,
            'need_a_survey' => $this->need_a_survey,
            'is_draft' => $this->is_draft,
            'created_by_name' => $this->createdBy->name,
            'created_at' => $this->created_at->format('d-m-Y'),
            'updated_at' => $this->updated_at->format('d-m-Y'),
        ];
    }
}
