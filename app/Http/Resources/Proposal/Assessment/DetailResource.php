<?php

namespace App\Http\Resources\Proposal\Assessment;

use App\Http\Resources\Approval\ApprovalCollection;
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use Illuminate\Http\Resources\Json\JsonResource;

class DetailResource extends JsonResource
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = null;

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
            'handover_type' => $this->handover_type,
            'handover_method' => $this->handover_method,
            'stage_percentage' => $this->stage_percentage,
            'status' => $this->status,
            'attachments' => new AttachmentCollection($this->whenLoaded('attachments')),
            'approvals' => new ApprovalCollection($this->whenLoaded('approvals')),
        ];
    }
}
