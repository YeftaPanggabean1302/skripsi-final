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
            'sub_module' => $this->sub_module,
            'is_trigger' => $this->is_trigger,
            'trigger_status' => $this->trigger_status,
            'subject' => $this->subject,
            'body' => $this->body,
            'reminder_id' => $this->reminder_id,
            'is_whatsapp' => $this->is_whatsapp,
            'is_email' => $this->is_email,
            'is_active' => $this->is_active,
        ];
    }
}
