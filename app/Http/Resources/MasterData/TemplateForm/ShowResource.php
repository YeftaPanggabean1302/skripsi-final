<?php

namespace App\Http\Resources\MasterData\TemplateForm;

use Illuminate\Http\Resources\Json\JsonResource;

class ShowResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $files = explode(',', $this->attachment->files);

        return [
            'id' => $this->id,
            'name' => $this->name,
            'is_active' => $this->is_active,
            'revisions' => collect($files)->map(function ($file, $index) {
                return [
                    'version' => $index + 1,
                    'file' => $file
                ];
            })->sortByDesc('version')->toArray()
        ];
    }
}
