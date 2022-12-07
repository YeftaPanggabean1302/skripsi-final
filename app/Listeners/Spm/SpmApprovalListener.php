<?php

namespace App\Listeners\Spm;

use App\Events\ApprovalEvent;
use App\Mail\SpmApprovalMail;
use App\Domain\IAM\Models\User;
use App\Domain\Notification\Generates\BodyTemplateSpmModule;
use App\Domain\Transaction\Models\Spm;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Contracts\Queue\ShouldQueue;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Notification\Models\Reminder;
use App\Shareds\Traits\TriggerApproveNotificationContract;

class SpmApprovalListener implements ShouldQueue
{
    use InteractsWithQueue;
    use TriggerApproveNotificationContract;

    /**
     * Create the event listener.
     *
     * @return void
     */
    public function __construct()
    {
    }

    /**
     * Handle the event.
     *
     * @param ApprovalEvent $event
     * @return void
     */
    public function handle(ApprovalEvent $event): void
    {
        $data = (new BodyTemplateSpmModule($event))->get();
        $users = User::hasRoleName($event->role)->get();

        if ($event->is_reminder) {
            reminderLog($event->data, $this->messageReminder($data));
            Reminder::with('to')
                ->whereName($event->reminder_name)
                ->whereIsActive(true)
                ->get()
                ->each(function (Reminder $reminder) use ($data, $users) {
                    $this->sendManyUsersNotification($reminder, $data, $users, SpmApprovalMail::class);
                });
        } else {
            NotificationSetting::with('to')
                ->whereModule(ModuleName::SPM_PUM)
                ->whereTrigger($event->trigger)
                ->whereIsActive(true)
                ->get()
                ->each(function (NotificationSetting $notification) use ($data, $users) {
                    $this->sendManyUsersNotification($notification, $data, $users, SpmApprovalMail::class);
                });
        }
    }

    /**
     * Determine if the event handler wants to be queued.
     *
     * @param ApprovalEvent $event
     * @return bool
     */
    public function shouldQueue(ApprovalEvent $event): bool
    {
        return $event->trigger === TriggerModuleName::APPROVAL && $event->data instanceof Spm;
    }
}
