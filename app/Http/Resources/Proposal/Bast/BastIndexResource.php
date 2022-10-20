<?php

namespace App\Http\Resources\Proposal\Bast;

use Illuminate\Http\Resources\Json\JsonResource;

class BastIndexResource extends JsonResource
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
            'company_name' => $this->company_name,
            'secondary_party' => $this->secondary_party,
            'status' => $this->status,
            'attachment' => attachmentResource($this->attachments()->latest()->value('upload_file')),
        ];
    }
}
