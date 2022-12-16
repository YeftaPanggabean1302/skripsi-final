<?php

namespace App\Http\Resources\MasterData\TemplateForm;

use App\Domain\Common\Models\Attachment;
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @method Attachment attachments()
 */
class EditResource extends JsonResource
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
        $attachments = $this->attachments()->latest()->value('upload_file');
        
        return [
            'id' => $this->id,
            'name' => $this->name,
            'is_active' => $this->is_active,
            'attachments' => $attachments,
        ];
    }
}
