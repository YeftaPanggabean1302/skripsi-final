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
                'link' => $notification->data['link'],
                'link_original' => $notification->data['link_original'],
                'request_number' => $notification->data['request_number'],
                'message' => $this->generateMessage($notification),
            ];
        });
    }

    /**
     * Generate notification message.
     *
     * @param  \Illuminate\Notifications\DatabaseNotification  $notification
     * @return string
     */
    private function generateMessage($notification)
    {
        $data = $notification->data;
        $message = '';

        // TODO: use condition to generate message based on notification status.
        if ($data['request_status'] == NotificationMessageStatus::APPROVAL) {
            $message = $data['request_name'] . ' meminta persetujuan anda untuk ' . $data['request_type'] . ' nomor ' . $data['request_number'];
        }

        if ($data['request_status'] == NotificationMessageStatus::APPROVED) {
            $message = $data['request_type'] . ' nomor ' . $data['request_number'] . ' telah disetujui';
        }

        if ($data['request_status'] == NotificationMessageStatus::REJECTED) {
            $message = $data['request_type'] . ' nomor ' . $data['request_number'] . ' telah ditolak';
        }

        if ($data['request_status'] == NotificationMessageStatus::FEEDBACK) {
            $message = $data['request_type'] . ' nomor ' . $data['request_number'] . ' meminta perbaikan';
        }

        if ($data['request_status'] == NotificationMessageStatus::SEND_TO_PIC_DH) {
            $message = $data['request_type'] . ' nomor ' . $data['request_number'] . ' telah dikirim ke PIC DH (' . $data['request_name'] . ')';
        }

        return $message
            ? $message . ' pada tanggal ' . $notification->created_at->translatedformat('j F Y')
            : $data['request_name'] . ' meminta/telah ' . strtolower($data['request_status']) . ' ' . $data['request_type'] . ' kepada ' . $data['user_name'] . ' pada tanggal ' . $notification->created_at->translatedformat('j F Y');
    }
}
