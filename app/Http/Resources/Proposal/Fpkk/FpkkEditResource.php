<?php

namespace App\Http\Resources\Proposal\Fpkk;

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
        return [
            'id' => $this->id,
            'fpkk_number' => $this->fpkk_number,
            'proposal_id' => $this->proposal_id ? (int) $this->proposal_id : null,
            'proposal_number_name' => $this->proposal_id ? $this->proposal->proposal_number . ' ' . $this->proposal->title : null,
            'activity_name' => $this->activity_name,
            'activity_description' => $this->activity_description,
            'implementation_start_date' => $this->implementation_start_date ? formatDate($this->implementation_start_date, 'M d Y H:i:s:A', 'Y-m-d') : null,
            'implementation_end_date' => $this->implementation_end_date ? formatDate($this->implementation_end_date, 'M d Y H:i:s:A', 'Y-m-d') : null,
            'attachment' => attachmentResource(Fpkk::find($this->id)->attachments()->latest()->value('upload_file')),
            'status' => $this->status,
            'proposer_role_name' => User::with('role')->where('id', $this->created_by)->first()->role->name,
        ];
    }
}
