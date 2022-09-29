<?php

namespace App\Http\Resources\Transaction\Pks;

use App\Http\Resources\Approval\ApprovalCollection;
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
     * @param  Request  $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        return [
            'id' => $this->id,
            'pks_number' => $this->pks_number,
            'proposal_id' => $this->proposal_id,
            'proposal' => $this->proposal->proposal_number . ' - ' . $this->proposal->title,
            'beneficiary' => $this->proposal->beneficiary->company_name,
            'description' => $this->description,
            'attachment_sheets' => $this->whenLoaded('attachmentSheets', new AttachmentCollection($this->attachmentSheets()->latest()->get())),
            'attachment_finals' => $this->whenLoaded('attachmentFinals', new AttachmentCollection($this->attachmentFinals()->latest()->get())),
            'status' => $this->status,
            'beneficiary_document_pks' => $this->whenLoaded('beneficiaryDocuments', $this->beneficiaryDocuments()->pluck('beneficiary_document_id')),
            'list_beneficiary_document_pks' => $this->whenLoaded('beneficiaryDocuments', $this->listBeneficiaryDocumentPks()),
            'approvals' => $this->whenLoaded('approvals', new ApprovalCollection($this->approvals()->get())),
            'activities' => $this->whenLoaded('activities', $this->activities()->get()),
            'phases' => $this->phases()->notApproved()->first(['status', 'description', 'role_id']),
        ];
    }

    /**
     * List support documents
     *
     * @return array
     */
    private function listBeneficiaryDocumentPks(): array
    {
        return $this->beneficiaryDocuments()->get()->map(function ($beneficiaryDocument) {
            return [
                'beneficiary_document_id' => $beneficiaryDocument->id,
                'support_document_name' => $beneficiaryDocument->supportDocument->name,
                'beneficiary_attachment' => attachmentResource($beneficiaryDocument->attachmentsLatest()->first()->upload_file),
            ];
        })->toArray();
    }
}
