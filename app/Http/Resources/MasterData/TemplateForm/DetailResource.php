<?php

namespace App\Http\Resources\MasterData\TemplateForm;

use App\Domain\Common\Models\Attachment;
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @method Attachment attachments()
 */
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
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        $attachments = $this->attachments()->orderBy('id')->get()->each(function ($attchment, $index) {
            $attchment->version = 'V' . (int)$index + 1;
        })->sortByDesc('version');
        $upload_files = $attachments->pluck('upload_file')->toArray();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'is_active' => $this->is_active,
            'last_revision_file' => array_shift($upload_files),
            'attachments' => new AttachmentCollection($attachments),
        ];
    }
}
