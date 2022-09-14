<?php

namespace App\Http\Resources\Proposal\DistributionMemo;

use Illuminate\Http\Resources\Json\JsonResource;

class MemoIndexResource extends JsonResource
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
            'status' => $this->status,
            'total_proposal' => $this->total,
            'attachment' => $this->attachments()->latest()->value('upload_file'),
        ];
    }
}
