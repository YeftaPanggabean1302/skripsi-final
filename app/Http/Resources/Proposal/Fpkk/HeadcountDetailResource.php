<?php

namespace App\Http\Resources\Proposal\Fpkk;

use Illuminate\Http\Resources\Json\JsonResource;

class HeadcountDetailResource extends JsonResource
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
            'headcount_load' => $this->headcount_load,
            'available_budget' => $this->available_budget
        ];
    }
}
