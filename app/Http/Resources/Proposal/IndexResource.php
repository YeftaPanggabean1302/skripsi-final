<?php

namespace App\Http\Resources\Proposal;

use Illuminate\Http\Resources\Json\JsonResource;

class IndexResource extends JsonResource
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
            'title' => $this->title,
            'stakeholder_name' => null,
            'stakeholder_proposer' => null,
            'beneficiary_company_name' => $this->beneficiary->company_name,
            'location_province' => $this->location->province,
            'status' => $this->is_rejected ? 'Ditolak' : 'Proses ' . $this->phase,
            'is_rejected' => $this->is_rejected,
        ];
    }
}
