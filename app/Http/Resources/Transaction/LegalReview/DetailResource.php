<?php

namespace App\Http\Resources\Transaction\LegalReview;

use App\Domain\Common\Enums\PhaseStatus;
use App\Http\Resources\Approval\ApprovalCollection;
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use App\Http\Resources\Transaction\LegalReviewSubmission\DetailResource as LegalReviewSubmissionDetailResource;
use App\Http\Resources\Transaction\DraftPks\DetailResource as DraftPksDetailResource;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DetailResource extends JsonResource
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
            'legal_review_number' => $this->legal_review_number,
            'legal_review_submission' => $this->whenLoaded('legalReviewSubmission', new LegalReviewSubmissionDetailResource($this->legalReviewSubmission)),
            'pks' => $this->whenLoaded('pks', new DraftPksDetailResource($this->pks)),
            'description' => $this->description,
            'status' => $this->status,
            'attachments' => $this->whenLoaded('attachments', new AttachmentCollection($this->attachments()->latest()->get())),
            'approvals' => $this->whenLoaded('approvals', new ApprovalCollection($this->approvals()->get())),
            'activities' => $this->whenLoaded('activities', $this->activities()->get()),
            'phases' => $this->phases()->whereIn('status', [PhaseStatus::PENDING, PhaseStatus::FEEDBACK])->first(['status', 'description', 'role_id']),
        ];
    }
}
