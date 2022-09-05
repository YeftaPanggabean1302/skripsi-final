<?php

namespace App\Http\Resources\Proposal\Survey;

use Illuminate\Http\Resources\Json\JsonResource;

class DetailResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|\Illuminate\Contracts\Support\Arrayable
    {
        return [
            'id' => $this->id,
            'status' => $this->status,
            'condition' => $this->condition,
            'attachments' => $this->attachments()->get()->map(function ($attachment, $index) {
                $split = explode('/', $attachment->upload_file);

                return [
                    'version' => $index + 1,
                    'upload_file' => $attachment->upload_file,
                    'upload_file_url' => route('common.attachment.show', [
                        'module' => 'fsas',
                        'filename' => count($split) > 0 ? $split[1] : $attachment->upload_file,
                    ]),
                    'created_at' => $attachment->created_at->format('d-m-Y'),
                    'updated_at' => $attachment->updated_at->format('d-m-Y'),
                ];
            })->sortBy('version')->toArray()
        ];
    }
}
