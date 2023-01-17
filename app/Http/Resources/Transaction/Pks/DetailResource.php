<?php

namespace App\Http\Resources\Transaction\Pks;

use App\Domain\ActivityLog\Traits\HasActivities;
use App\Http\Resources\Approval\ApprovalCollection;
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use App\Http\Resources\Notification\ReminderLog\ReminderLogResource;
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
        return [
            'id' => $this->id,
            'pks_number' => $this->pks_number,
            'proposal_title' => $this->proposal->proposal_number . ' - ' . $this->proposal->title,
            'beneficiary_id' => $this->proposal->beneficiary?->id ?? '-',
            'beneficiary_company_name' => $this->proposal->beneficiary?->company_name ?? '-',
            'description' => $this->description,
            'attachment_sheet' => attachmentResource($this->attachmentSheets()->first()?->upload_file),
            'attachment_sheets' => $this->whenLoaded('attachmentSheets', new AttachmentCollection($this->attachmentSheets()->latest()->get())),
            'attachment_finals' => $this->whenLoaded('attachmentFinals', new AttachmentCollection($this->attachmentFinals()->latest()->get())),
            'attachment_verbals' => $this->whenLoaded('attachmentVerbals', new AttachmentCollection($this->attachmentVerbals()->latest()->get())),
            'status' => $this->status,
            'approvals' => $this->whenLoaded('approvals', new ApprovalCollection($this->approvals()->get())),
            'activities' => $this->whenLoaded('activities', $this->collectionActivites()),
            'phases' => $this->phases()->notApproved()->first(['status', 'description', 'role_id']),
            'reminder_logs' => ReminderLogResource::collection($this->reminderLogs()->get()),
            'attachment_memo' => attachmentResource($this->proposal->proposalMemo()->first()?->distributionMemo->attachments()->first()->upload_file),
        ];
    }
}
