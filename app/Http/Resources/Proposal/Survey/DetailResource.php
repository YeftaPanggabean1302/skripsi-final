<?php

namespace App\Http\Resources\Proposal\Survey;

use App\Http\Resources\Approval\ApprovalCollection;
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use Illuminate\Http\Resources\Json\JsonResource;

class DetailResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|\Illuminate\Contracts\Support\Arrayable
    {
        return [
            'id' => $this->id,
            'status' => $this->status,
            'condition' => $this->condition,
            'attachments' => new AttachmentCollection($this->whenLoaded('attachments')),
            'approvals' => new ApprovalCollection($this->whenLoaded('approvals')),
        ];
    }
}
