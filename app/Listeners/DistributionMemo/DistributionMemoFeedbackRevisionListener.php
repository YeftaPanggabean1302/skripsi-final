<?php

namespace App\Listeners\DistributionMemo;

use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Generates\SetBodyProposalModule;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Events\ApprovalEvent;
use App\Mail\DistributionMemoApprovalMail;
use App\Notifications\ViaEmailNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class DistributionMemoFeedbackRevisionListener implements ShouldQueue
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
            ->whereModule(ModuleName::DISTRIBUTION_MEMO)
            ->whereTrigger($event->trigger)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($event) {
                // TODO: add class for set data
                $data = (new SetBodyProposalModule($event))->feedbackRevision()->get();
                $event->data->createdBy->notify(new ViaEmailNotification(
                    DistributionMemoApprovalMail::class,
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
            $event->trigger === TriggerModuleName::FEEDBACK_REVISION &&
            $event->data instanceof DistributionMemo;
    }
}
