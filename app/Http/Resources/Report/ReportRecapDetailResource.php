<?php

namespace App\Http\Resources\Report;

use Illuminate\Http\Resources\Json\JsonResource;

class ReportRecapDetailResource extends JsonResource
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
            'name' => $this->name,
            'allocation' => $this->allocation,
            'allocation_percentage' => 0,
            'commitment' => $this->commitment,
            'commitment_percentage' => 0,
            'realization' => $this->realization,
            'realization_percentage' => 0,
        ];
    }


}
