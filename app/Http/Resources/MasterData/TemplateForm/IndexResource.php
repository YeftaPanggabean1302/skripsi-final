<?php

namespace App\Http\Resources\MasterData\TemplateForm;

use Illuminate\Http\Resources\Json\JsonResource;

class IndexResource extends JsonResource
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
            'is_active' => $this->is_active,
            'revision' => count($files),
            'last_revision_file' => end($files),
        ];
    }
}
