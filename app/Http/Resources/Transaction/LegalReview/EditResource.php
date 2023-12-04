<?php

namespace App\Http\Resources\Transaction\LegalReview;

use App\Domain\Common\Enums\PhaseStatus;
use App\Http\Resources\Approval\ApprovalCollection;
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EditResource extends JsonResource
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
     * @param  Request  $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        return [
            'id' => $this->id,
            'legal_review_number' => $this->legal_review_number ??  null,
            'legal_review_submission_id' => $this->legal_review_submission_id ? $this->legal_review_submission_id : null,
            'pks_id' => $this->pks_id ? $this->pks_id : null,
            'description' => $this->description,
            'status' => $this->status,
            'attachment_sheets' => $this->whenLoaded('attachmentSheets', new AttachmentCollection($this->attachmentSheets()->latest()->get())),
            'attachment_finals' => $this->whenLoaded('attachmentFinals', new AttachmentCollection($this->attachmentFinals()->latest()->get())),
            'approvals' => $this->whenLoaded('approvals', new ApprovalCollection($this->approvals()->get())),
            'phases' => $this->phases()->notApproved()->first(['status', 'description', 'role_id']),
        ];
    }
}
