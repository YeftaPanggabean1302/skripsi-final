<?php

namespace App\Http\Resources\Proposal\Bast;

use Illuminate\Http\Resources\Json\JsonResource;

class BastDetailResource extends JsonResource
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = 'data';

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
            'proposal_id' => (int) $this->proposal_id,
            'proposal_name' => $this->proposal ? $this->proposal->proposal_number . ' - ' . $this->proposal->title : null,
            'company_name' => $this->company_name,
            'secondary_party' => $this->secondary_party,
            'status' => $this->status,
            'attachment' => attachmentResource($this->attachments()->latest()->value('upload_file')),
            'feedback_note' => $this->approvals()->first()?->notes,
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
