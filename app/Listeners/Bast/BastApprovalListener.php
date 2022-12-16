<?php

namespace App\Listeners\Bast;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Generates\BodyTemplateBastModule;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Notification\Models\Reminder;
use App\Domain\Proposal\Models\Bast;
use App\Events\ApprovalEvent;
use App\Mail\BastApprovalMail;
use App\Shareds\Traits\TriggerApproveNotificationContract;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class BastApprovalListener implements ShouldQueue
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
        $data = (new BodyTemplateBastModule($event))->get();
        $users = User::hasRoleName($event->role)->get();

        if ($event->is_reminder) {
            reminderLog($event->data, $this->messageReminder($data));
            Reminder::with('to')
                ->whereName($event->reminder_name)
                ->whereIsActive(true)
                ->get()
                ->each(function (Reminder $reminder) use ($data, $users) {
                    $this->sendManyUsersNotification($reminder, $data, $users, BastApprovalMail::class);
                });
        } else {
            NotificationSetting::with('to')
                ->whereModule(ModuleName::BAST)
                ->whereTrigger($event->trigger)
                ->whereIsActive(true)
                ->get()
                ->each(function (NotificationSetting $notification) use ($data, $users) {
                    $this->sendManyUsersNotification($notification, $data, $users, BastApprovalMail::class);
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
        return $event->trigger === TriggerModuleName::APPROVAL && $event->data instanceof Bast;
    }
}
