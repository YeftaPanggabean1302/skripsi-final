<?php

namespace App\Http\Resources\Proposal\ProposalDistributionMemo;

use App\Domain\Proposal\Applications\ProposalDistributionMemoCrudApplication;
use Illuminate\Http\Resources\Json\JsonResource;

class ProposalMemoIndexResource extends JsonResource
{
    public function __construct(
        private ProposalDistributionMemoCrudApplication $proposalMemoCrudApp
    )
    {
    }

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
            'title' => $this->title,
            'type' => $this->type,
            'sector' => $this->sector->name,

            /** TODO: when stakeholder is done, set 'proposer' => $this->stakeholder->proposer */
            'proposer' => null,

            /**TODO: when assesment is done, change total budget into 'total_budget' => $this->proposalMemoCrudApp->calculateRealizationBudget 
             * (
             * $this->approved_budget
             * $this->id,
             * $this->assessment->handover_type, 
             * $this->assessment->stage_percentage,
             * ), 
            */
            'total_budget' => $this->approved_budget,

            'location_province' => $this->location->province,
        ];
    }
}
