<?php

namespace App\Http\Resources\Transaction\Pks;

use App\Http\Resources\Common\Attachment\AttachmentResource;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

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
     * @param  Request  $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        return [
            'id' => $this->id,
            'proposal_value' => $this->proposal->id,
            'proposal_label' => $this->proposal->proposal_number . ' - ' . $this->proposal->title,
            'beneficiary_company_name' => $this->proposal->beneficiary->company_name,
            'description' => $this->description,
            'status' => $this->status,
            'attachment_sheet' => new AttachmentResource($this->whenLoaded('attachmentSheet')),
        ];
    }
}
