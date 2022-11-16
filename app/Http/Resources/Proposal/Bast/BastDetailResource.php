<?php

namespace App\Http\Resources\Proposal\Bast;

use Illuminate\Http\Resources\Json\JsonResource;

class BastDetailResource extends JsonResource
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
            'proposal_id' => (int) $this->proposal_id,
            'proposal_name' => $this->proposal->proposal_number . ' - ' . $this->proposal->title,
            'company_name' => $this->company_name,
            'secondary_party' => $this->secondary_party,
            'status' => $this->status,
            'attachment' => attachmentResource($this->attachments()->latest()->value('upload_file')),
            'feedback_note' => $this->approvals()->first()->notes ? $this->approvals()->first()->notes : null,
        ];
    }
}
