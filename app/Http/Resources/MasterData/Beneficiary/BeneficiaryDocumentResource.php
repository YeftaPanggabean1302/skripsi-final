<?php

namespace App\Http\Resources\MasterData\Beneficiary;

use Illuminate\Http\Resources\Json\JsonResource;

class BeneficiaryDocumentResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $files = $this->attachments()->pluck('upload_file')->toArray();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'revision' => count($files),
            'attachment' => $this->attachments()->latest()->first(),
            'support_document' => $this->supportDocument()->latest()->first(),
        ];
    }
}
