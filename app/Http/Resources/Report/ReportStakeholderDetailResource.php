<?php

namespace App\Http\Resources\Report;

use Illuminate\Http\Resources\Json\JsonResource;

class ReportStakeholderDetailResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this['id'],
            'title' => $this['title'],
            "proposed_budget" => $this['proposed_budget'],
            "proposal_status" => $this['proposal_status'],
            "is_rejected" => $this['is_rejected'],
            "stakeholder_name" => $this['stakeholder_name'],
            "stakeholder_proposer" => $this['stakeholder_proposer'],
            "stakeholder_department" => $this['stakeholder_department'],
            "budget" => $this['budget'],
            "phase" => $this['phase'],
        ];
    }


}
