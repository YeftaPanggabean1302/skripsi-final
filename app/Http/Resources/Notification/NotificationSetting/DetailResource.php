<?php

namespace App\Http\Resources\Notification\NotificationSetting;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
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
     * @param  Request  $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        return [
            'id' => $this->id,
            'module' => $this->module,
            'trigger' => $this->trigger,
            'to' => $this->to?->name,
            'cc' => $this->cc,
            'bcc' => $this->bcc,
            'subject' => $this->subject,
            'template_namespace' => $this->whatsappTemplate?->namespace,
            'template_name' => $this->whatsappTemplate?->name,
            'body' => $this->body,
            'is_whatsapp' => $this->is_whatsapp,
            'is_email' => $this->is_email,
            'is_active' => $this->is_active,
            'created_at' => $this->created_at->translatedformat('d F Y'),
            'created_by' => $this->createdBy->name,
            'updated_at' => $this->updated_at->translatedformat('d F Y'),
            'updated_by' => $this->updatedBy->name,
        ];
    }
}
