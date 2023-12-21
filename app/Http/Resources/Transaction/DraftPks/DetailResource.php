<?php

namespace App\Http\Resources\Transaction\DraftPks;

use App\Http\Resources\Common\Attachment\AttachmentCollection;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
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
     * @param Request $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        $attachmentSheets = $this->attachmentSheets()->latest()->get();
        $attachmentFinals = $this->attachmentFinals()->latest()->get();

        return [
            'id' => $this->id,
            'pks_number' => $this->pks_number,
            'proposal_value' => $this->proposal_id,
            'proposal_label' => $this->proposal ? $this->proposal?->proposal_number . ' - ' . $this->proposal?->title : null,
            'beneficiary_id' => $this->proposal?->beneficiary?->id ?? '-',
            'beneficiary_company_name' => $this->proposal?->beneficiary?->company_name ?? '-',
            'description' => $this->description,
            'attachment_sheet' => attachmentResource($this->attachmentSheets()->first()?->upload_file),
            'attachment_sheets' => new AttachmentCollection($this->attachmentSheets()->latest()->get()),
            'attachment_finals' => new AttachmentCollection($this->attachmentFinals()->latest()->get()),
            'attachments' => new AttachmentCollection($attachmentSheets->merge($attachmentFinals)),
            'status' => $this->status,
        ];
    }
}
