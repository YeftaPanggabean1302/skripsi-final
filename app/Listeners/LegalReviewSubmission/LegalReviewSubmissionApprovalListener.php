<?php

namespace App\Listeners\LegalReviewSubmission;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Generates\BodyTemplateLegalReviewSubmissionModule;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Notification\Models\Reminder;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Events\ApprovalEvent;
use App\Mail\LegalReviewSubmissionApprovalMail;
use App\Shareds\Traits\TriggerApproveNotificationContract;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class LegalReviewSubmissionApprovalListener implements ShouldQueue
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
        $data = (new BodyTemplateLegalReviewSubmissionModule($event))->get();
        $users = User::hasRoleName($event->role)->get();

        if ($event->is_reminder) {
            reminderLog($event->data, $this->messageReminder($data));
            Reminder::with('to')
                ->whereName($event->reminder_name)
                ->whereIsActive(true)
                ->get()
                ->each(function (Reminder $reminder) use ($data, $users) {
                    $this->sendManyUsersNotification($reminder, $data, $users, LegalReviewSubmissionApprovalMail::class);
                });
        } else {
            NotificationSetting::with('to')
                ->whereModule(ModuleName::LEGAL_REVIEW_SUBMISSION)
                ->whereTrigger($event->trigger)
                ->whereIsActive(true)
                ->get()
                ->each(function (NotificationSetting $notification) use ($data, $users) {
                    $this->sendManyUsersNotification($notification, $data, $users, LegalReviewSubmissionApprovalMail::class);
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
        return $event->trigger === TriggerModuleName::APPROVAL && $event->data instanceof LegalReviewSubmission;
    }
}
