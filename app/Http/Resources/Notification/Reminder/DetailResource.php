<?php

namespace App\Http\Resources\Notification\Reminder;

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
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'duration_day' => $this->duration_day,
            'remind_day' => $this->remind_day,
            'is_repeat' => $this->is_repeat,
            'every' => $this->every,
            'to_value' => $this->to?->id,
            'to_label' => $this->to ? $this->to->name . ' - ' . $this->to->role->name : null,
            'is_whatsapp' => $this->is_whatsapp,
            'is_email' => $this->is_email,
            'subject' => $this->subject,
            'body' => $this->body,
            'cc' => $this->cc,
            'bcc' => $this->bcc,
            'template_namespace' => $this->whatsappTemplate?->namespace,
            'template_name' => $this->whatsappTemplate?->name,
            'is_active' => $this->is_active,
            'created_at' => $this->created_at->translatedformat('d F Y'),
            'created_by' => $this->createdBy->name,
            'updated_at' => $this->updated_at->translatedformat('d F Y'),
            'updated_by' => $this->updatedBy->name,
        ];
    }
}
