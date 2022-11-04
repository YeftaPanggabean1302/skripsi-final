<?php

namespace App\Http\Resources\Transaction\LegalReviewSubmission;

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
            'submission_number' => $this->submission_number,
            'description' => $this->description,
            'count' => $this->count,
            'status' => $this->status,
            'attachment_sheet' => attachmentResource($this->attachments_sheet_upload_file),
            'attachment_final' => attachmentResource($this->attachments_final_upload_file),
        ];
    }
}
