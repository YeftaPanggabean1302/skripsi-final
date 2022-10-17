<?php

namespace App\Http\Resources\Proposal\Assessment;

use App\Domain\Common\Models\Attachment;
use App\Http\Resources\Approval\ApprovalCollection;
use App\Http\Resources\Common\Attachment\AttachmentResource;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @method Attachment attachments()
 */
class FeedbackResource extends JsonResource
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
        $attachment = $this->attachments()->latest()->first();

        return [
            'id' => $this->id,
            'handover_type' => $this->handover_type,
            'handover_method' => $this->handover_method,
            'stage_percentage' => $this->stage_percentage,
            'status' => $this->status,
            'attachment' => new AttachmentResource($attachment),
            'approvals' => new ApprovalCollection($this->whenLoaded('approvals')),
            'approved_budget' => $this->proposal->approved_budget,
        ];
    }
}
