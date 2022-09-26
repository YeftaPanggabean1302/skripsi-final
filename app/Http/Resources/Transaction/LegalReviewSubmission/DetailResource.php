<?php

namespace App\Http\Resources\Transaction\LegalReviewSubmission;

use App\Domain\Common\Enums\PhaseStatus;
use App\Http\Resources\Approval\ApprovalCollection;
use App\Http\Resources\Common\Attachment\AttachmentResource;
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
            'submission_number' => $this->submission_number,
            'description' => $this->description,
            'status' => $this->status,
            'attachment_sheet' => $this->whenLoaded('attachmentSheet', new AttachmentResource($this->attachmentSheet)),
            'attachment_final' => $this->whenLoaded('attachmentFinal', new AttachmentResource($this->attachmentFinal)),
            'legalReviewSubmissionPksUser' => $this->whenLoaded('legalReviewSubmissionPksUser', $this->legalReviewSubmissionPivot()),
            'approvals' => $this->whenLoaded('approvals', new ApprovalCollection($this->approvals()->get())),
            'activities' => $this->whenLoaded('activities', $this->activities()->get()),
            'phases' => $this->phases()->whereIn('status', [PhaseStatus::PENDING, PhaseStatus::FEEDBACK])->first(['status', 'description', 'role_id']),
        ];
    }

    /**
     * Optimize response in pivot table
     *
     * @return mixed
     */
    public function legalReviewSubmissionPivot(): mixed
    {
        return $this->legalReviewSubmissionPksUser()->get()->map(function ($legalReviewSubmission) {
            return [
                'pks_id' => $legalReviewSubmission->pivot->pks_id,
                'user_id' => $legalReviewSubmission->pivot->user_id,
            ];
        });
    }
}
