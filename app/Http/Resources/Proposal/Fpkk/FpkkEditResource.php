<?php

namespace App\Http\Resources\Proposal\Fpkk;

use Exception;
use Carbon\Carbon;
use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Models\Fpkk;
use Illuminate\Http\Resources\Json\JsonResource;

class FpkkEditResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $startDate = null;
        $endDate = null;

        try {
            $startDate = $this->implementation_start_date ? Carbon::createFromFormat('M d Y H:i:s:A', $this->implementation_start_date) : null;
            $endDate = $this->implementation_end_date ? Carbon::createFromFormat('M d Y H:i:s:A', $this->implementation_end_date) : null;
        } catch(Exception) {
            $startDate = $this->implementation_start_date;
            $endDate = $this->implementation_end_date;
        }

        return [
            'id' => $this->id,
            'fpkk_number' => $this->fpkk_number,
            'proposal_id' => $this->proposal_id ? (int) $this->proposal_id : null,
            'proposal_number_name' => $this->proposal_id ? $this->proposal->proposal_number . ' ' . $this->proposal->title : null,
            'activity_name' => $this->activity_name,
            'activity_description' => $this->activity_description,
            'implementation_start_date' => $startDate,
            'implementation_end_date' => $endDate,
            'attachment' => attachmentResource(Fpkk::find($this->id)->attachments()->latest()->value('upload_file')),
            'status' => $this->status,
            'proposer_role_name' => User::with('role')->where('id', $this->created_by)->first()->role->name,
        ];
    }
}
