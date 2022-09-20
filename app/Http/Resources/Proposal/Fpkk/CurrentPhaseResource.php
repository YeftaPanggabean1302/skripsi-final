<?php

namespace App\Http\Resources\Proposal\Fpkk;

use App\Domain\IAM\Models\Role;
use Illuminate\Http\Resources\Json\JsonResource;

class CurrentPhaseResource extends JsonResource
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
            'role_id' => $this->role_id,
            'role_name' => Role::where('id', $this->role_id)->value('name'),
            'user_id' => $this->user_id
        ];
    }
}
