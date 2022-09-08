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
            'title' => $this->proposal->title,
            'type' => $this->proposal->type,
            'sector' => $this->proposal->sector->name,

            /** TODO: when stakeholder is done, set 'proposer' => $this->proposal->stakeholder->proposer */
            'proposer' => null,

            'total_budget' => $this->budget_realization,
            'location_province' => $this->proposal->location->province,
        ];
    }
}
