<?php

namespace App\Http\Resources\MasterData\Stakeholder;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Resources\Json\JsonResource;

class IndexResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'proposer' => $this->proposer,
            'department' => $this->department,
            'directorate' => $this->directorate,
            'scr_division' => $this->scr_division,
            'institution' => $this->institution,
        ];
    }
}
