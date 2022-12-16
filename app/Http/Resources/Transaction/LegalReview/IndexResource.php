<?php

namespace App\Http\Resources\Transaction\LegalReview;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class IndexResource extends JsonResource
{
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
            'legal_review_number' => $this->legal_review_number,
            'proposal_number' => $this->proposal_number,
            'attachments_sheet_upload_file' => attachmentResource($this->attachments_sheet_upload_file),
            'attachments_final_upload_file' => attachmentResource($this->attachments_final_upload_file),
            'status' => $this->status,
        ];
    }
}
