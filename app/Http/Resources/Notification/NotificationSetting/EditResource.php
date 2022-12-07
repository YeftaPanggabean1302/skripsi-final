<?php

namespace App\Http\Resources\Notification\NotificationSetting;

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
            'module' => $this->module,
            'trigger' => $this->trigger,
            'to_value' => $this->to?->id,
            'to_label' => $this->to?->name,
            'cc' => $this->cc,
            'bcc' => $this->bcc,
            'subject' => $this->subject,
            'template_id' => $this->whatsappTemplate?->id,
            'template_namespace' => $this->whatsappTemplate?->namespace,
            'template_name' => $this->whatsappTemplate?->name,
            'body' => $this->body,
            'is_whatsapp' => $this->is_whatsapp,
            'is_email' => $this->is_email,
            'is_active' => $this->is_active,
        ];
    }
}
