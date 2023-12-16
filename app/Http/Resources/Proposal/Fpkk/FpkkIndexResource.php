<?php

namespace App\Http\Resources\Proposal\Fpkk;

use Illuminate\Http\Resources\Json\JsonResource;

class FpkkIndexResource extends JsonResource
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
            'fpkk_number' => $this->fpkk_number,
            'activity_name' => $this->activity_name,
            'attachment' => $this->upload_file ? attachmentResource($this->upload_file) : null,
            'status' => $this->status
        ];
    }
}
