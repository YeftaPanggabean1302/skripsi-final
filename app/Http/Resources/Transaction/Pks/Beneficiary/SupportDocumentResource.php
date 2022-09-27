<?php

namespace App\Http\Resources\Transaction\Pks\Beneficiary;

use App\Http\Resources\Common\Attachment\AttachmentCollection;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SupportDocumentResource extends JsonResource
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
            'id' => $this->id,
            'support_document_id' => $this->supportDocument->id,
            'support_document_name' => $this->supportDocument->name,
            'attachments' => new AttachmentCollection($this->whenLoaded('attachmentsLatest')),
        ];
    }
}
