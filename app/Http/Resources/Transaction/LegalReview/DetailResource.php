<?php

namespace App\Http\Resources\Transaction\LegalReview;

use App\Domain\ActivityLog\Traits\HasActivities;
use App\Http\Resources\Approval\ApprovalCollection;
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use App\Http\Resources\Notification\ReminderLog\ReminderLogResource;
use App\Http\Resources\Transaction\LegalReviewSubmission\DetailResource as LegalReviewSubmissionDetailResource;
use App\Http\Resources\Transaction\DraftPks\DetailResource as DraftPksDetailResource;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DetailResource extends JsonResource
{
    use HasActivities;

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
        $attachmentSheets = $this->attachmentSheets()->latest()->get();
        $attachmentFinals = $this->attachmentFinals()->latest()->get();

        return [
            'id' => $this->id,
            'legal_review_number' => $this->legal_review_number,
            'legal_review_submission' => $this->whenLoaded('legalReviewSubmission', new LegalReviewSubmissionDetailResource($this->legalReviewSubmission)),
            'pks' => $this->whenLoaded('pks', new DraftPksDetailResource($this->pks)),
            'description' => $this->description,
            'status' => $this->status,
            'attachment_sheet_submissions' => $this->legalReviewSubmission ? $this->whenLoaded('legalReviewSubmission', new AttachmentCollection($this->legalReviewSubmission->attachmentSheets()->latest()->get())) : null,
            'attachment_final_submissions' => $this->legalReviewSubmission ? $this->whenLoaded('legalReviewSubmission', new AttachmentCollection($this->legalReviewSubmission->attachmentFinals()->latest()->get())) : null,
            'attachment_sheets' => $this->whenLoaded('attachmentSheets', new AttachmentCollection($this->attachmentSheets()->latest()->get())),
            'attachment_finals' => $this->whenLoaded('attachmentFinals', new AttachmentCollection($this->attachmentFinals()->latest()->get())),
            'attachments' => new AttachmentCollection($attachmentSheets->merge($attachmentFinals)),
            'approvals' => $this->whenLoaded('approvals', new ApprovalCollection($this->approvals()->get())),
            'activities' => $this->whenLoaded('activities', $this->collectionActivites()),
            'phases' => $this->phases()->notApproved()->first(['status', 'description', 'role_id']),
            'reminder_logs' => ReminderLogResource::collection($this->reminderLogs()->get()),
            'additional_files' => new AttachmentCollection($this->attachmentAdditionals()->get()),
        ];
    }
}
