<?php

namespace App\Http\Resources\Proposal\Bast;

use Illuminate\Http\Resources\Json\JsonResource;

class BastEditResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'bast_number' => $this->bast_number,
            'proposal_id' => $this->proposal?->id ?? null,
            'status' => $this->status,
            'company_name' => $this->company_name,
            'secondary_party' => $this->secondary_party,
            'attachment' => attachmentResource($this->attachments()->latest()->value('upload_file')),
            'additional_files' => $this->resultAdditionalFiles(),
        ];
    }

    /**
     * Get additional files
     *
     * @return array
     */
    private function resultAdditionalFiles(): array
    {
        $results = [];
        if ($this->bastAdditionalFiles()->count() > 0) {
            foreach ($this->bastAdditionalFiles()->get() as $item) {
                if ($item->attachmentRabs()->count() > 0) {
                    $results['attachment_rab'] = attachmentResource($item->attachmentRabs()->latest()->value('upload_file'));
                } elseif ($item->attachmentReceipts()->count() > 0) {
                    $results['attachment_receipt'] = attachmentResource($item->attachmentReceipts()->latest()->value('upload_file'));
                } elseif ($item->attachmentAccounts()->count() > 0) {
                    $results['attachment_account'] = attachmentResource($item->attachmentAccounts()->latest()->value('upload_file'));
                } elseif ($item->attachmentInvoices()->count() > 0) {
                    $results['attachment_invoice'] = attachmentResource($item->attachmentInvoices()->latest()->value('upload_file'));
                }
            }
        }

        return $results;
    }
}
