<?php

namespace App\Http\Resources\Common\Attachment;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Resources\Json\JsonResource;

class AttachmentResource extends JsonResource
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
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        $split = explode('/', $this->upload_file);

        return [
            'id' => $this->id,
            'version' => $this->version ?? null,
            'upload_file' => $this->upload_file,
            'upload_file_url' => count($split) > 1 ? route('common.attachment.show', ['module' => $split[0], 'filename' => $split[1]]) : null,
            'created_at' => $this->created_at->translatedFormat('d F Y'),
            'updated_at' => $this->updated_at->translatedFormat('d F Y'),
            'causer_name' => $this->createdBy?->name,
            'causer_role' => $this->createdBy?->role?->name,
            'description' => $this->description,
        ];
    }
}
