<?php

namespace App\Observers\Notification;

use App\Domain\Notification\Models\NotificationSetting;
use Illuminate\Support\Facades\Auth;

class NotificationSettingObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param NotificationSetting $notificationSetting
     * @return void
     */
    public function creating(NotificationSetting $notificationSetting): void
    {
        $notificationSetting->created_by = Auth::id();
        $notificationSetting->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param NotificationSetting $notificationSetting
     * @return void
     */
    public function updating(NotificationSetting $notificationSetting): void
    {
        $notificationSetting->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param NotificationSetting $notificationSetting
     * @return void
     */
    public function deleting(NotificationSetting $notificationSetting): void
    {
        $notificationSetting->deleted_by = Auth::id();
    }
}
