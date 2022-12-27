<?php

namespace App\Http\Resources\Monitoring\ProgramMonitoring;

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
        return array_merge(
            [
                'id' => $this->id,
                'progress' => $this->progress,
                'user_name' => $this->whenLoaded('createdBy', $this->createdBy->name),
                'attachments' => $this->whenLoaded('attachments', attachmentResource($this->attachments()->latest()->first()->upload_file)),
            ],
            $this->whenLoaded('proposal', [
                'proposal_id' => $this->proposal->id,
                'proposal_number' => $this->proposal->proposal_number,
                'proposal_title' => $this->proposal->title,
                'beneficiary_company_name' => $this->proposal->beneficiary?->company_name,
                'locations' => [
                    'province' => $this->proposal->location->province,
                    'village' => $this->proposal->location->village,
                    'district' => $this->proposal->location->district,
                    'city' => $this->proposal->location->city,
                    'postal_code' => $this->proposal->location->postal_code,
                ],
            ], [])
        );
    }
}
