<?php

namespace App\Http\Resources\Transaction\LegalReviewSubmission;

use App\Domain\ActivityLog\Traits\HasActivities;
use App\Domain\IAM\Models\User;
use App\Http\Resources\Approval\ApprovalCollection;
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use App\Http\Resources\Notification\ReminderLog\ReminderLogResource;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Collection;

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
            'submission_number' => $this->submission_number,
            'description' => $this->description,
            'status' => $this->status,
            'attachment_sheets' => $this->whenLoaded('attachmentSheets', new AttachmentCollection($this->attachmentSheets()->latest()->get())),
            'attachment_finals' => $this->whenLoaded('attachmentFinals', new AttachmentCollection($this->attachmentFinals()->latest()->get())),
            'attachments' => new AttachmentCollection($attachmentSheets->merge($attachmentFinals)),
            'legalReviewSubmissionPksUser' => $this->whenLoaded('legalReviewSubmissionPksUser', $this->legalReviewSubmissionPivot()),
            'approvals' => $this->whenLoaded('approvals', new ApprovalCollection($this->approvals()->get())),
            'activities' => $this->whenLoaded('activities', $this->collectionActivites()),
            'phases' => $this->phases()->notApproved()->first(['status', 'description', 'role_id']),
            'reminder_logs' => ReminderLogResource::collection($this->reminderLogs()->get()),
        ];
    }

    /**
     * Optimize response in pivot table
     *
     * @return Collection
     */
    public function legalReviewSubmissionPivot(): Collection
    {
        return $this->legalReviewSubmissionPksUser()->get()->map(function ($legalReviewSubmission) {
            $user = User::find($legalReviewSubmission->pivot->user_id);

            return [
                'pks_id' => (int) $legalReviewSubmission->pivot->pks_id,
                'user_id' => $user ? $user->id : null,
                'user_name' => $user ? $user->name : null,
            ];
        });
    }
}
