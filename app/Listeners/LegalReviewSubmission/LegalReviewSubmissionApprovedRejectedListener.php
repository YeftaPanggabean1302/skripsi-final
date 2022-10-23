<?php

namespace App\Listeners\LegalReviewSubmission;

use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Generates\SetBodyLegalReviewSubmissionModule;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Events\ApprovalEvent;
use App\Mail\LegalReviewSubmissionApprovalMail;
use App\Notifications\ViaEmailNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class LegalReviewSubmissionApprovedRejectedListener implements ShouldQueue
{
    use InteractsWithQueue;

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
        NotificationSetting::with('to')
            ->whereModule(ModuleName::LEGAL_REVIEW_SUBMISSION)
            ->whereTrigger($event->trigger)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($event) {
                // TODO: add class for set data
                $data = (new SetBodyLegalReviewSubmissionModule($event))->approvedRejected()->get();
                $event->data->createdBy->notify(new ViaEmailNotification(
                    LegalReviewSubmissionApprovalMail::class,
                    $data,
                    $notification
                ));
            });
    }

    /**
     * Determine if the event handler wants to be queued.
     *
     * @param ApprovalEvent $event
     * @return bool
     */
    public function shouldQueue(ApprovalEvent $event): bool
    {
        return config('smi.send_notification_email') &&
            $event->trigger === TriggerModuleName::APPROVED_REJECTED &&
            $event->data instanceof LegalReviewSubmission;
    }
}
