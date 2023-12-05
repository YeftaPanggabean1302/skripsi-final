<?php

namespace App\Http\Resources\Proposal\Fpkk;

use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Models\DistributionMemo;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Log;

class FpkkDetailResource extends JsonResource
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
        $assessment = null;
        $distributionMemo = null;
        if($this->proposal_id) {
            $assessment = Assessment::where('proposal_id', $this->proposal_id)->first();
            $distributionMemo = DistributionMemo::whereHas('proposalMemo', function ($query) {
                return $query->where('proposal_id', $this->proposal_id);
            })->first();
        }

        Log::debug([
            'implementation_start_date' => formatDate($this->implementation_start_date, 'M d Y H:i:s:A', 'd F Y'),
            'implementation_end_date' => formatDate($this->implementation_end_date, 'M d Y H:i:s:A', 'd F Y')
        ]);

        return [
            'id' => $this->id,
            'fpkk_number' => $this->fpkk_number,
            'allocated_budget' => $this->allocated_budget,
            'proposal_name' => $this->proposal ? $this->proposal->proposal_number .' - '. $this->proposal->title : null,
            'proposal_id' => $this->proposal ? $this->proposal->id : null,
            'assessment_attachment' => $assessment ? attachmentResource($assessment
                ->attachments()
                ->latest()
                ->value('upload_file')) : null,
            'memo_attachment' => $distributionMemo ? attachmentResource($distributionMemo
                ->attachments()
                ->latest()
                ->value('upload_file')) : null,
            'activity_name' => $this->activity_name,
            'activity_description' => $this->activity_description,
            'implementation_start_date' => $this->implementation_start_date ? formatDate($this->implementation_start_date, 'M d Y H:i:s:A', 'd F Y') : null,
            'implementation_end_date' => $this->implementation_end_date ? formatDate($this->implementation_end_date, 'M d Y H:i:s:A', 'd F Y') : null,
            'attachment' => attachmentResource(Fpkk::find($this->id)
                ->attachments()
                ->latest()
                ->value('upload_file')),
            'status' => $this->status,
            'created_by' => $this->created_by,
            'director_count' => $this->fpkk_type - 1,
            'headcount_status' => $this->headcount_status,
            'feedback_note' => $this->approvals()->first() ? $this->approvals()->first()->notes : null,
            'proposer_role_name' => User::with('role')->where('id', $this->created_by)->first()->role->name,
            'memo_number' => $distributionMemo?->memo_number,
            'memo_updated_at' => $distributionMemo?->updated_at->translatedFormat('d F Y'),
        ];
    }
}
