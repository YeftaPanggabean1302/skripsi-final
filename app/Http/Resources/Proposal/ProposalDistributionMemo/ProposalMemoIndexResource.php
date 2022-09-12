<?php

namespace App\Http\Resources\Proposal\ProposalDistributionMemo;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Domain\Proposal\Services\ProposalMemoService;

class ProposalMemoIndexResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $proposalMemoService = new ProposalMemoService;

        return [
            'id' => $this->id,
            'title' => $this->title,
            'type' => $this->type,
            'sector' => $this->sector->name,

            /** TODO: when stakeholder is done, set 'proposer' => $this->stakeholder->proposer */
            'proposer' => null,

            'total_budget' => $proposalMemoService->calculateRealizationBudget(
                $this->approved_budget,
                $this->assessment->handover_type,
                $this->assessment->stage_percentage,
                $this->id
            ),

            'location_province' => $this->location->province,
        ];
    }
}
