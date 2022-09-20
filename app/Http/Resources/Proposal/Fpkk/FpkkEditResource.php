<?php

namespace App\Http\Resources\Proposal\Fpkk;

use App\Domain\Proposal\Models\Fpkk;
use Illuminate\Http\Resources\Json\JsonResource;

class FpkkEditResource extends JsonResource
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
            'fpkk_number' => $this->fpkk_number,
            'proposal_id' => $this->proposal_id,
            'activity_name' => $this->activity_name,
            'activity_description' => $this->activity_description,
            'attachment' => Fpkk::find($this->id)->attachments()->latest()->value('upload_file'),
            'status' => $this->status
        ];
    }
}
