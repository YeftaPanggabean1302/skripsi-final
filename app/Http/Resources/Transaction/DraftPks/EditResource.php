<?php

namespace App\Http\Resources\Transaction\DraftPks;

use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use App\Domain\Transaction\Models\Pks;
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
     * @param Request $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        $proposal_value = $this->proposal?->id ?? null;
        $proposal_label = $this->proposal?->proposal_number ? $this->proposal?->proposal_number . ' - ' . $this->proposal?->title : null;

        if (Pks::where('proposal_id', $this->proposal_id)->where('status', DraftPksStatusEnum::LEGAL_REVIEW_REQUEST)->exists()) {
            $proposal_value = null;
            $proposal_label = null;
        }

        return [
            'id' => $this->id,
            'pks_number' => $this->pks_number,
            'proposal_value' => $proposal_value,
            'proposal_label' => $proposal_label,
            'beneficiary_id' => $this->proposal?->beneficiary?->id ?? '-',
            'beneficiary_company_name' => $this->proposal?->beneficiary?->company_name ?? '-',
            'description' => $this->description,
            'status' => $this->status,
            'attachment_sheets' => $this->whenLoaded('attachmentSheets', new AttachmentCollection($this->attachmentSheets()->latest()->get())),
            'attachment_finals' => $this->whenLoaded('attachmentFinals', new AttachmentCollection($this->attachmentFinals()->latest()->get())),
            'beneficiary_document_ids' => !empty($proposal_value) ? $this->whenLoaded('beneficiaryDocuments', $this->beneficiaryDocuments()->pluck('beneficiary_document_id')) : [],
        ];
    }
}
