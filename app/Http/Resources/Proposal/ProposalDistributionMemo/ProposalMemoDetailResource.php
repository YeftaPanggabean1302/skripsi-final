<?php

namespace App\Http\Resources\Proposal\ProposalDistributionMemo;

use App\Domain\Proposal\Applications\ProposalDistributionMemoCrudApplication;
use Illuminate\Http\Resources\Json\JsonResource;

class ProposalMemoDetailResource extends JsonResource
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
            'id' => $this->id,
            'title' => $this->proposal->proposal_number .' - '. $this->proposal->title,
            'beneficiary_company_name' => $this->proposal->beneficiary?->company_name,
            'type' => $this->proposal->type,
            'sector' => $this->proposal->sector?->name ?? '-',
            'proposer' => $this->proposal->stakeholder?->proposer ?? '-',
            'total_budget' => (int) $this->budget_realization,
            'location_region' => $this->proposal->location->region,
        ];
    }
}
