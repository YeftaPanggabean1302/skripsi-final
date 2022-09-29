<?php

namespace App\Http\Resources\Component\AutoField;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DetailProposalPksResource extends JsonResource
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
            'beneficiary_id' => $this->beneficiary_id,
            'beneficiary_company_name' => $this->whenLoaded('beneficiary', $this->beneficiary->company_name),
            'list_beneficiary_documents' => $this->whenLoaded('beneficiary', $this->listBeneficiaryDocuments()),
        ];
    }

    /**
     * List support documents
     *
     * @return array
     */
    private function listBeneficiaryDocuments(): array
    {
        return $this->beneficiary->beneficiaryDocument()->get()->map(function ($beneficiaryDocument) {
            return [
                'beneficiary_document_id' => $beneficiaryDocument->id,
                'support_document_name' => $beneficiaryDocument->supportDocument->name,
                'beneficiary_attachment' => attachmentResource($beneficiaryDocument->attachmentsLatest()->first()->upload_file),
            ];
        })->toArray();
    }
}
