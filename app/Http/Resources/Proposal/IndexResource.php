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
            'beneficary_company_name' => null,
            'location_province' => $this->location->province,
            // TODO: status di baca dari kolom status pada tabel surveys, assessments, fsas
            'status' => null,
        ];
    }
}
