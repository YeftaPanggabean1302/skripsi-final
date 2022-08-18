<?php

namespace App\Http\Resources\MasterData\TemplateForm;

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
        $files = $this->attachment()->pluck('upload_files')->toArray();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'revision' => count($files),
            'attachment' => $this->attachment,
            'support_document' => $this->supportDocument,
        ];
    }
}
