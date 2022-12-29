<?php

namespace App\Http\Resources\Monitoring\ProgramMonitoring;

use App\Domain\ActivityLog\Traits\HasActivities;
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DetailResource extends JsonResource
{
    use HasActivities;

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
                'attachment' => $this->whenLoaded('attachments', attachmentResource($this->attachments()->latest()->first()->upload_file)),
                'attachments' => $this->whenLoaded('attachments', new AttachmentCollection($this->attachments()->latest()->get())),
                'activities' => $this->whenLoaded('activities', $this->collectionActivites()),
            ],
            $this->whenLoaded('proposal', [
                'title' =>  $this->proposal->title,
                'proposal_number' => $this->proposal->proposal_number,
                'beneficiary_company_name' => $this->proposal->beneficiary?->company_name ?? '-',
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
