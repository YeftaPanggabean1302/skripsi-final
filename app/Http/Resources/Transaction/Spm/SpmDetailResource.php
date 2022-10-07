<?php

namespace App\Http\Resources\Transaction\Spm;

use Illuminate\Http\Request;
use App\Domain\Transaction\Models\Spm;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Resources\Json\JsonResource;

class SpmDetailResource extends JsonResource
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
            'spm_data' => [
                'spm_id' => $this->spm->id,
                'spm_number' => $this->spm->spm_number,
                'spm_type' => $this->spm->spm_type,
                'payment_amount' => $this->spm->payment_amount,
                'payment_type' => $this->spm->payment_type,
                'beneficiary_name' => $this->spm->beneficiary_name,
                'created_by' => $this->spm->created_by,
            ],
            'proposal_id' => $this->id,
            'proposal_name' => $this->proposal_number .' - '. $this->title,
            'beneficiary' => [
                'bank_ref_name' => $this->beneficiary->bank_ref_name,
                'bank_name' => $this->beneficiary->bank_name,
                'bank_account_number' =>$this->beneficiary->bank_account_number,
                'bank_branch_office' => $this->beneficiary->bank_branch_office
            ],

            'assessment_attachment' => $this->whenLoaded('assessment', attachmentResource($this->assessment->attachments()->first()->upload_file)),

            'pks_attachment' => $relatedPksData ? attachmentResource($pksAttachment) : null,

            'fpkk_attachment' => $this->whenLoaded('fpkk', attachmentResource($this->fpkk->attachments()->first()->upload_file)),

            'bast_attachment' => $this->whenLoaded('bast', $relatedBastData ? attachmentResource($this->bast->attachments()->first()->upload_file) : null),

            'spm_attachment' => attachmentResource($this->spm->attachments()->latest()->value('upload_file')),
            
            'listBeneficiaryDocuments' => $this->whenLoaded('beneficiary', $this->selectedBeneficiaryDocumentResource()),
            'status' => $this->spm->status
        ];
    }

    /** 
     * Method ini digunakan untuk mendapatkan data dari beneficiary document yang dipilih
     * 
     * @return array
     * @throws \Throwable
    */
    private function selectedBeneficiaryDocumentResource (): array 
    {
        $spm = Spm::find($this->spm->id);
        return collect($spm->beneficiaryDocuments()->get())->map(function($item) {
            return [
                'document_id' => $item->id,
                'beneficiary_id' => $item->beneficiary->id,
                'document_name' => $item->supportDocument->name,
                'document_attachment' => attachmentResource($item->attachments()->first()->upload_file)
            ];
        })->toArray();
    }
}
