<?php

namespace App\Http\Resources\Transaction\Spm;

use App\Domain\Transaction\Models\Spm;
use Illuminate\Http\Resources\Json\JsonResource;

class SpmIndexResource extends JsonResource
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
            'spm_number' => $this->spm_number,
            'beneficiary_name' => $this->beneficiary_name,
            'payment_amount' => $this->payment_amount,
            'attachment' => Spm::find($this->id)->attachments()->latest()->value('upload_file'),
            'status' => $this->status
        ];
    }
}
