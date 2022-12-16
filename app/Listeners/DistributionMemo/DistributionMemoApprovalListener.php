<?php

namespace App\Listeners\DistributionMemo;

use App\Events\ApprovalEvent;
use App\Domain\IAM\Models\User;
use App\Domain\Notification\Generates\BodyTemplateDistributionMemoModule;
use Illuminate\Queue\InteractsWithQueue;
use App\Mail\DistributionMemoApprovalMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Notification\Models\Reminder;
use App\Shareds\Traits\TriggerApproveNotificationContract;

class DistributionMemoApprovalListener implements ShouldQueue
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
        $data = (new BodyTemplateDistributionMemoModule($event))->get();
        $users = User::hasRoleName($event->role)->get();

        if ($event->is_reminder) {
            reminderLog($event->data, $this->messageReminder($data));
            Reminder::with('to')
                ->whereName($event->reminder_name)
                ->whereIsActive(true)
                ->get()
                ->each(function (Reminder $reminder) use ($data, $users) {
                    $this->sendManyUsersNotification($reminder, $data, $users, DistributionMemoApprovalMail::class);
                });
        } else {
            NotificationSetting::with('to')
                ->whereModule(ModuleName::DISTRIBUTION_MEMO)
                ->whereTrigger($event->trigger)
                ->whereIsActive(true)
                ->get()
                ->each(function (NotificationSetting $notification) use ($data, $users) {
                    $this->sendManyUsersNotification($notification, $data, $users, DistributionMemoApprovalMail::class);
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
        return $event->trigger === TriggerModuleName::APPROVAL && $event->data instanceof DistributionMemo;
    }
}
