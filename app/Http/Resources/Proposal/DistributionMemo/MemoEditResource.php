<?php

namespace App\Http\Resources\Proposal\DistributionMemo;

use Illuminate\Http\Resources\Json\JsonResource;

class MemoEditResource extends JsonResource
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
            'memo_number' => $this->memo_number,
            'batch' => $this->batch,
            'year' => $this->year,
            'description' => $this->description,
            'status' => $this->status,
            'attachment' => $this->attachments()->latest()->value('upload_file'),
            'attachment_url' => attachmentResource($this->attachments()->latest()->value('upload_file')) ? attachmentResource($this->attachments()->latest()->value('upload_file'))['upload_file_url'] : null,
        ];
    }
}
