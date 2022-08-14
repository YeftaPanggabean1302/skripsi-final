<?php

namespace App\Http\Resources\MasterData\TemplateForm;

use Illuminate\Http\Resources\Json\JsonResource;

class DetailResource extends JsonResource
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = null;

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
            'last_revision_file' => end($files),
            'attachments' => collect($files)->map(function ($file, $index) {
                return [
                    'version' => $index + 1,
                    'file' => $file,
                    'created_at' => $this->attachment->created_at->format('d-m-Y'),
                    'updated_at' => $this->attachment->updated_at->format('d-m-Y'),
                ];
            })->sortByDesc('version')->toArray(),
        ];
    }
}
