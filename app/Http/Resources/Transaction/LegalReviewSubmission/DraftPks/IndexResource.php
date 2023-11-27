<?php

namespace App\Http\Resources\Transaction\LegalReviewSubmission\DraftPks;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class IndexResource extends JsonResource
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
            'pks_number' => $this->pks_number,
            'proposal_title' => $this->proposal?->title,
            'beneficiary_company_name' => $this->proposal?->beneficiary?->company_name ?? '-',
            'status' => $this->status,
            'proposal_sector_name' => $this->proposal?->sector?->name ?? '-',
            'proposal_location_city' => $this->proposal?->location->city,
            'proposal_approved_budget' => $this->proposal?->approved_budget ? numberFormatId($this->proposal?->approved_budget) : null,
        ];
    }
}
