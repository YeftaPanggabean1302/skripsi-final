<?php

namespace App\Http\Resources\Component\AutoField;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DetailProposalSpmResource extends JsonResource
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
        $relatedPksData = $this->pks()->first();
        $relatedBastData = $this->bast()->first();
        $pksAttachment = $relatedPksData ? $relatedPksData->attachmentFinals()->upload_file : null;
        return [
            'proposal_id' => $this->id,
            'proposal_name' => $this->proposal_number .' - '. $this->title,
            'payment_amount' => $this->fpkk->allocated_budget,
            'beneficiary' => [
                'company_name' => $this->beneficiary->company_name,
                'bank_ref_name' => $this->beneficiary->bank_ref_name,
                'bank_name' => $this->beneficiary->bank_name,
                'bank_account_number' =>$this->beneficiary->bank_account_number,
                'bank_branch_office' => $this->beneficiary->bank_branch_office
            ],

            'assessment_attachment' => $this->whenLoaded('assessment', attachmentResource($this->assessment->attachments()->first()->upload_file)),

            'pks_attachment' => $relatedPksData ? attachmentResource($pksAttachment) : null,

            'fpkk_attachment' => $this->whenLoaded('fpkk', attachmentResource($this->fpkk->attachments()->first()->upload_file)),

            'bast_attachment' => $this->whenLoaded('bast', $relatedBastData ? attachmentResource($this->bast->attachments()->first()->upload_file) : null),
            
            'listBeneficiaryDocuments' => $this->whenLoaded('beneficiary', $this->beneficiaryDocumentResource()),
        ];
    }

    /** 
     * Method ini digunakan untuk mendapatkan data beneficiary documents dari beneficiary_id
     * pada tabel proposals
     * 
     * @return array
     * @throws \Throwable
    */
    private function beneficiaryDocumentResource (): array 
    {
        return collect($this->beneficiary->beneficiaryDocument()->get())->map(function($item) {
            return [
                'document_id' => $item->id,
                'document_name' => $item->supportDocument->name,
                'document_attachment' => attachmentResource($item->supportDocument->attachmentsLatest()->first()->upload_file)
            ];
        })->toArray();
    }
}
