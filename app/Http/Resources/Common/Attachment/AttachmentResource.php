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
            'version' => $this->version ?? null,
            'upload_file' => $this->upload_file,
            'upload_file_url' => route('common.attachment.show', [
                'module' => count($split) > 1 ? $split[0] : null,
                'filename' => count($split) > 1 ? $split[1] : $this->upload_file,
            ]),
            'created_at' => $this->created_at->format('d-m-Y H:i:s'),
            'updated_at' => $this->updated_at->format('d-m-Y H:i:s'),
        ];
    }
}
