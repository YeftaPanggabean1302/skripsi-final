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
        $files = $this->attachments()->pluck('upload_file')->toArray();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'is_active' => $this->is_active,
            'last_revision_file' => end($files),
            'attachments' => $this->attachments()->get()->map(function ($attachment, $index) {
                return [
                    'version' => 'V' . $index + 1,
                    'upload_file' => $attachment->upload_file,
                    'created_at' => $attachment->created_at->format('d-m-Y'),
                    'updated_at' => $attachment->updated_at->format('d-m-Y'),
                ];
            })->sortByDesc('version')->toArray(),
        ];
    }
}
