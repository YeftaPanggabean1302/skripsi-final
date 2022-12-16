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
            'bast_number' => $this->bast_number,
            'proposal_id' => $this->proposal->id,
            'status' => $this->status,
            'company_name' => $this->company_name,
            'secondary_party' => $this->secondary_party,
            'attachment' => attachmentResource($this->attachments()->latest()->value('upload_file')),
        ];
    }
}
