<?php

namespace App\Http\Resources\Proposal\Fpkk;

use Exception;
use Carbon\Carbon;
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
        $start_date;
        $end_date;

        try {
            $start_date = Carbon::createFromFormat('M d Y H:i:s:A', $this->implementation_start_date);
            $end_date = Carbon::createFromFormat('M d Y H:i:s:A', $this->implementation_end_date);
        } catch(Exception) {
            $start_date = $this->implementation_start_date;
            $end_date = $this->implementation_end_date;
        }

        return [
            'id' => $this->id,
            'fpkk_number' => $this->fpkk_number,
            'proposal_id' => (int) $this->proposal_id,
            'activity_name' => $this->activity_name,
            'activity_description' => $this->activity_description,
            'implementation_start_date' => $start_date,
            'implementation_end_date' => $end_date,
            'attachment' => attachmentResource(Fpkk::find($this->id)->attachments()->latest()->value('upload_file')),
            'status' => $this->status
        ];
    }
}
