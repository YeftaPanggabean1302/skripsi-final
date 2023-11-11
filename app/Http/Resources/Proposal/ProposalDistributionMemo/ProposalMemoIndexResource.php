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
        $proposalMemoService = new ProposalMemoService();

        return [
            'id' => $this->id,
            'title' => $this->proposal_number .' - '. $this->title,
            'type' => $this->type,
            'sector' => $this->sector?->name ?? '-',
            'proposer' => $this->stakeholder?->proposer ?? '-',
            'total_budget' => $proposalMemoService->calculateRealizationBudget(
                $this->approved_budget,
                $this->assessment->handover_type,
                $this->assessment->stage_percentage,
                $this->id
            ),
            'location_province' => $this->location->province,
            'location_region' => $this->location->region,
            'beneficiary_company_name' => $this->beneficiary?->company_name,
        ];
    }
}
