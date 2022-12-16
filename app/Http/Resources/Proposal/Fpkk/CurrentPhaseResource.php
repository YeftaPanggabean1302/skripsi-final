<?php

namespace App\Http\Resources\Proposal\Fpkk;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use Illuminate\Http\Resources\Json\JsonResource;

class CurrentPhaseResource extends JsonResource
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = 'data';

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
            'user_id' => $this->user_id,
            'user_name' => User::where('id', $this->user_id)->value('name'),
        ];
    }
}
