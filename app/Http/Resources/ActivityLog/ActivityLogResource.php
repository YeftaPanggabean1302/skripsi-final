<?php

namespace App\Http\Resources\ActivityLog;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ActivityLogResource extends JsonResource
{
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
            'description' => $this->description,
            'causer_name' => $this->causer_type::find($this->causer_id)?->name,
            'causer_role_name' => $this->causer_type::find($this->causer_id)?->role?->name,
            'propoerties' => $this->properties,
            'event' => $this->event,
            'created_at' => $this->created_at->translatedFormat('d M Y H:i:s'),
        ];
    }
}
