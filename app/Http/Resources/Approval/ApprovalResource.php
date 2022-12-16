<?php

namespace App\Http\Resources\Approval;

use App\Http\Resources\Common\Attachment\AttachmentResource;
use Illuminate\Http\Resources\Json\JsonResource;

class ApprovalResource extends JsonResource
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
            'notes' => $this->notes,
            'state' => $this->state,
            'approved_by_id' => optional($this->approvedBy)->id,
            'approved_by_name' => optional($this->approvedBy)->name,
            'created_at' => $this->created_at->format('d-m-Y'),
            'attachment' => $this->whenLoaded('attachment', new AttachmentResource($this->attachment)),
        ];
    }
}
