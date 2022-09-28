<?php

namespace App\Http\Resources\Proposal\ProposalDistributionMemo;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Domain\Proposal\Services\ProposalMemoService;

class ProposalMemoEditResource extends JsonResource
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
            'proposal_id' => $this->proposal_id,
            'distribution_memo_id' => $this->distribution_memo_id,
            'budget_realization' => $this->budget_realization,

            /** TODO: when stakeholder is done, set 'proposer' => $this->stakeholder->proposer */
            'proposal' => $this->proposal,
        ];
    }
}
