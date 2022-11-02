<?php

namespace App\Http\Resources\Notification;

use App\Domain\Notification\Enums\NotificationMessageStatus;
use Illuminate\Http\Resources\Json\JsonResource;

class NotificationResource extends JsonResource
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
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return $this->map(function ($notification) {
            return [
                'id' => $notification->id,
                'notifiable_id' => $notification->notifiable_id,
                'notifiable_type' => $notification->notifiable_type,
                'type' => $notification->type,
                'created_at' => $notification->created_at,
                'updated_at' => $notification->updated_at,
                'read_at' => $notification->read_at,
                'link' => isset($notification->data['link']) ? $notification->data['link'] : null,
                'link_original' => isset($notification->data['link_original']) ? $notification->data['link_original'] : null,
                'request_number' => isset($notification->data['request_number']) ? $notification->data['request_number'] : null,
                'message' => $this->generateMessage($notification),
            ];
        });
    }

    /**
     * Generate notification message.
     *
     * @param  \Illuminate\Notifications\DatabaseNotification  $notification
     * @return string|null
     */
    private function generateMessage($notification): ?string
    {
        $data = $notification->data;
        if (count($data) > 0) {
            return null;
        }

        $message = ucfirst($data['request_type']) . ' nomor ' . $data['request_number'];

        if ($data['request_status'] === NotificationMessageStatus::APPROVAL) {
            $message = $data['request_name'] . ' meminta persetujuan Anda untuk ' . $message;
        }

        if ($data['request_status'] === NotificationMessageStatus::APPROVED) {
            $message = $message . ' telah disetujui';
        }

        if ($data['request_status'] === NotificationMessageStatus::REJECTED) {
            $message = $message . ' telah ditolak';
        }

        if ($data['request_status'] === NotificationMessageStatus::FEEDBACK) {
            $message = $message . ' memerlukan perbaikan';
        }

        if ($data['request_status'] === NotificationMessageStatus::SEND_TO_PIC_DH) {
            $message = $message . ' telah dikirim ke PIC DH';
        }

        return $message . ' pada tanggal ' . $notification->created_at->translatedformat('j F Y');
    }
}
