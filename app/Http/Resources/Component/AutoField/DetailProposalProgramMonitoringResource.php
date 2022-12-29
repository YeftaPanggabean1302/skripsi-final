<?php

namespace App\Http\Resources\Component\AutoField;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DetailProposalProgramMonitoringResource extends JsonResource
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
            'proposal_number' => $this->proposal_number,
            'beneficiary_company_name' => $this->beneficiary?->company_name,
            'locations' => [
                'province' => $this->location->province,
                'village' => $this->location->village,
                'district' => $this->location->district,
                'city' => $this->location->city,
                'postal_code' => $this->location->postal_code,
            ],
        ];
    }
}
