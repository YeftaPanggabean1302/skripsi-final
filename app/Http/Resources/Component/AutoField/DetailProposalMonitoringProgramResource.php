<?php

namespace App\Http\Resources\Component\AutoField;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DetailProposalMonitoringProgramResource extends JsonResource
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
            'proposal_id' => $this->id,
            'proposal_name' => $this->proposal_number .' - '. $this->title,
            'beneficiary_company_name' => $this->beneficiary?->company_name,
            'locations' => [
                'village' => $this->location->village,
                'district' => $this->location->district,
                'city' => $this->location->city,
                'province' => $this->location->province,
                'postal_code' => $this->location->postal_code,
            ],
        ];
    }
}
