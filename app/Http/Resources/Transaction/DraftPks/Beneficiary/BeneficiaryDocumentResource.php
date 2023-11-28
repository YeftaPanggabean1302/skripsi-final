<?php

namespace App\Http\Resources\Transaction\DraftPks\Beneficiary;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BeneficiaryDocumentResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param Request $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        return [
            'support_document_id' => (int) $this->support_document_id,
            'beneficiary_documents_id' => (int) $this->beneficiary_documents_id,
            'support_documents_name' => $this->support_documents_name,
            'attachment' => attachmentResource($this->attachments_upload_file),
        ];
    }
}
