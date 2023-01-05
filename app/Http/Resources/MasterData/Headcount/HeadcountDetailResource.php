<?php

namespace App\Http\Resources\MasterData\Headcount;

use Illuminate\Http\Resources\Json\JsonResource;

class HeadcountDetailResource extends JsonResource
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
            'id' => $this->id,
            'name' => $this->headcount_load,
            'budget' => $this->available_budget,
            'year' => $this->year,
            'inUsed' => $this->fpkks()->exists()
        ];
    }
}
