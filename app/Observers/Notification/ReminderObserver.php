<?php

namespace App\Observers\Notification;

use App\Domain\Notification\Models\Reminder;
use Illuminate\Support\Facades\Auth;

class ReminderObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Reminder $reminder
     * @return void
     */
    public function creating(Reminder $reminder): void
    {
        $reminder->created_by = Auth::id();
        $reminder->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Reminder $reminder
     * @return void
     */
    public function updating(Reminder $reminder): void
    {
        $reminder->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Reminder $reminder
     * @return void
     */
    public function deleting(Reminder $reminder): void
    {
        $reminder->deleted_by = Auth::id();
    }
}
