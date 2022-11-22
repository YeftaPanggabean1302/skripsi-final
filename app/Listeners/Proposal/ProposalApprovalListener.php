<?php

namespace App\Listeners\Proposal;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Generates\BodyTemplateProposalModule;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Notification\Models\Reminder;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Survey;
use App\Events\ApprovalEvent;
use App\Mail\ProposalApprovalMail;
use App\Shareds\Traits\TriggerApproveNotificationContract;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class ProposalApprovalListener implements ShouldQueue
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
        $data = (new BodyTemplateProposalModule($event))->get();
        $users = User::hasRoleName($event->role)->get();

        if ($event->is_reminder) {
            reminderLog($event->data, $this->messageReminder($data));
            Reminder::with('to')
                ->whereName($event->reminder_name)
                ->whereIsActive(true)
                ->get()
                ->each(function (Reminder $reminder) use ($data, $users) {
                    $this->sendManyUsersNotification($reminder, $data, $users, ProposalApprovalMail::class);
                });
        } else {
            NotificationSetting::with('to')
                ->whereModule(ModuleName::getModuleByClassModel($event->data))
                ->whereTrigger($event->trigger)
                ->whereIsActive(true)
                ->get()
                ->each(function (NotificationSetting $notification) use ($data, $users) {
                    $this->sendManyUsersNotification($notification, $data, $users, ProposalApprovalMail::class);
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
        return $event->trigger === TriggerModuleName::APPROVAL &&
            (
                $event->data instanceof Fsa ||
                $event->data instanceof Survey ||
                $event->data instanceof Assessment
            );
    }
}
