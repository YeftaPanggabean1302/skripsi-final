<?php

namespace App\Http\Resources\Notification\ReminderLog;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Carbon;

class ReminderLogArrayResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this['id'],
            'description' => $this['description'],
            'created_at' => Carbon::parse($this['created_at'])->translatedFormat('d F Y H:i'),
        ];
    }
}
