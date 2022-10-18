<?php

namespace App\Http\Resources\Report;

use Illuminate\Http\Resources\Json\JsonResource;

class ReportRecapDetailResource extends JsonResource
{

    public function calculate() {
        $this->allocation = 0;
        $this->realization = 0;
        $this->commitment = 0;

        foreach ($this->proposals as $proposal) {
            $this->allocation += $proposal->proposed_budget ?? 0;
            foreach ($proposal->proposalMemo as $propMemo) {
                $this->realization += $propMemo->budget_realization ?? 0;
                
                $this->commitment += $propMemo->distribution_memo->commitment ?? 0;
            }
        }
    }

    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $this->calculate();
        return [
            'id' => $this->id,
            'name' => $this->name,
            'allocation' => $this->allocation,
            'realization' => $this->realization,
            'commitment' => $this->commitment,
            'allocation_percentage' => $this->allocation * 100 / ($this->total->allocation != 0 ? $this->total->allocation : 1),
            'realization_percentage' => $this->realization * 100 / ($this->total->realization != 0 ? $this->total->realization : 1),
            'commitment_percentage' => $this->commitment * 100 / ($this->total->commitment != 0 ? $this->total->commitment : 1),
        ];
    }
}
