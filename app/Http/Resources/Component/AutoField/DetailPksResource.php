<?php

namespace App\Http\Resources\Component\AutoField;

use App\Http\Resources\Common\Attachment\AttachmentCollection;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DetailPksResource extends JsonResource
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
     * @param  Request  $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        return [
            'proposal_number' => $this->proposal->proposal_number,
            'attachment_sheets' => $this->whenLoaded('attachmentSheets', new AttachmentCollection($this->attachmentSheets()->latest()->get())),
        ];
    }
}
