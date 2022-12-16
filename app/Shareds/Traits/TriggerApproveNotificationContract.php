<?php

namespace App\Shareds\Traits;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Notification\Models\Reminder;
use App\Notifications\ViaEmailNotification;
use App\Notifications\ViaWhatsappNotification;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Notification;

trait TriggerApproveNotificationContract
{
    /**
     * Send many users notification.
     *
     * @param NotificationSetting|Reminder $notification
     * @param array $data
     * @param Collection|array $users
     * @param string $class_mailable
     * @return void
     */
    public function sendManyUsersNotification(NotificationSetting|Reminder $notification, array $data, Collection|array $users, string $class_mailable): void
    {
        $users = $notification->to ? collect([$notification->to]) : $users;
        if ($notification->is_whatsapp) {
            Notification::send(
                $users,
                (new ViaWhatsappNotification($data, $notification))->delay(now()->addSeconds(5))
            );
        } else {
            Notification::send($users, new ViaEmailNotification(
                $class_mailable,
                $data,
                $notification
            ));
        }
    }

    /**
     * Send single user notification.
     *
     * @param NotificationSetting|Reminder $notification
     * @param array $data
     * @param User $user
     * @param string $class_mailable
     * @return void
     */
    public function sendSingleUserNotification(NotificationSetting|Reminder $notification, array $data, User $user, string $class_mailable): void
    {
        if ($notification->is_whatsapp) {
            $user->notify(
                (new ViaWhatsappNotification($data, $notification))->delay(now()->addSeconds(5))
            );
        } else {
            $user->notify(new ViaEmailNotification(
                $class_mailable,
                $data,
                $notification
            ));
        }
    }

    /**
     * Generate data description for reminder log.
     *
     * @param array $data data array yang sudah optmimasi dengan generate body template
     * @return string
     */
    protected function messageReminder(array $data): string
    {
        $message = ucfirst($data['request_type']) . ' [' . $data['request_number'] . ']';
        $message = $data['request_name'] . ' meminta persetujuan ' . $message;

        return $message;
    }
}
