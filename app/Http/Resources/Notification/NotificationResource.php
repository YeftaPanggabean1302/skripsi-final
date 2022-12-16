<?php

namespace App\Http\Resources\Notification;

use App\Domain\Notification\Enums\NotificationMessageStatus;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;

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
                'link' => $this->getLink($notification),
                'link_original' => $this->getLinkOriginal($notification),
                'request_number' => $this->getRequestNumber($notification),
                'message' => $this->generateMessage($notification),
            ];
        });
    }

    /**
     * Get and validate notification link.
     *
     * @param  \Illuminate\Notifications\DatabaseNotification  $notification
     * @return string|null
     */
    private function getLink($notification): ?string
    {
        $data = $notification->data;

        if (empty($data) || !isset($data['link'])) {
            return null;
        }

        return $data['link'];
    }

    /**
     * Get and validate notification link original.
     *
     * @param  \Illuminate\Notifications\DatabaseNotification  $notification
     * @return string|null
     */
    private function getLinkOriginal($notification): ?string
    {
        $data = $notification->data;

        if (empty($data) || !isset($data['link_original'])) {
            return null;
        }

        return $data['link_original'];
    }

    /**
     * Get and validate notification request number.
     *
     * @param  \Illuminate\Notifications\DatabaseNotification  $notification
     * @return string|null
     */
    private function getRequestNumber($notification): ?string
    {
        $data = $notification->data;

        if (empty($data) || !isset($data['request_number'])) {
            return null;
        }

        return $data['request_number'];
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
        $requestData = ['request_number', 'request_type', 'request_status', 'request_name'];

        if (empty($data) || !empty(array_diff($requestData, array_keys($data)))) {
            return null;
        }

        $message = ucfirst($data['request_type']) . ' [' . $data['request_number'] . ']';

        switch ($data['request_status']) {
            case Str::contains($data['request_status'], NotificationMessageStatus::PROCESS):
                $message = $data['request_name'] . ' menunggu tindak lanjut Anda untuk ' . $message;
                break;
            case Str::contains($data['request_status'], NotificationMessageStatus::APPROVAL):
                $message = $data['request_name'] . ' meminta persetujuan ' . $message;
                break;
            case Str::contains($data['request_status'], NotificationMessageStatus::APPROVED):
                $message = $message . ' telah disetujui' . (isset($data['approval_name']) ? ' oleh ' . $data['approval_name'] : '');
                break;
            case Str::contains($data['request_status'], NotificationMessageStatus::REJECTED):
                $message = $message . ' telah ditolak' . (isset($data['approval_name']) ? ' oleh ' . $data['approval_name'] : '');
                break;
            case Str::contains($data['request_status'], [NotificationMessageStatus::FEEDBACK, 'feedback']):
                $message = $message . ' memerlukan perbaikan' . (isset($data['approval_name']) ? ' menurut ' . $data['approval_name'] : '');
                break;
            case NotificationMessageStatus::SEND_TO_PIC_DH:
                $message = $message . ' telah dikirim ke PIC DH';
                break;
            default:
                $message = $message . ' berubah status menjadi ' . $data['request_status'] . ' oleh ' . $data['request_name'];
                break;
        }

        return $message . ' ' . $notification->created_at->diffForHumans();
    }
}
