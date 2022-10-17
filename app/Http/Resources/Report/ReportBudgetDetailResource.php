<?php

namespace App\Http\Resources\Report;

use Illuminate\Http\Resources\Json\JsonResource;

class ReportBudgetDetailResource extends JsonResource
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
            'batch_1' => $this->sectorBudget['batch_1'],
            'batch_2' => $this->sectorBudget['batch_2'],
            'batch_3' => $this->sectorBudget['batch_3'],
        ];
    }


}
