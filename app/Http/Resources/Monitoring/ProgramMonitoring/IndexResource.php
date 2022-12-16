<?php

namespace App\Http\Resources\Monitoring\ProgramMonitoring;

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
            'proposal_number' => $this->proposal_number,
            'proposal_title' => $this->proposal_title,
            'company_name' => $this->company_name,
            'user_name' => $this->user_name,
            'attachments_upload_file' => attachmentResource($this->attachments()->first()->upload_file),
            'progress' => $this->progress,
        ];
    }
}
