<?php

namespace App\Http\Resources\Proposal\Bast;

use Illuminate\Http\Resources\Json\JsonResource;

class BastEditResource extends JsonResource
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
            'proposal_id' => $this->proposal->id,
            'status' => $this->status,
        ];
    }
}
