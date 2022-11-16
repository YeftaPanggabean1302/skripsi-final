<?php

namespace App\Listeners\Proposal;

use App\Domain\Notification\Generates\BodyTemplateProposalModule;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Proposal\Models\Assessment;
use App\Events\ApprovalEvent;
use App\Mail\ProposalApprovalMail;
use App\Shareds\Traits\TriggerApproveNotificationContract;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class ProposalFeedbackRevisionListener implements ShouldQueue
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
        $data = (new BodyTemplateProposalModule($event))->feedbackRevision()->get();

        NotificationSetting::with('to')
            ->whereModule(ModuleName::ASSESSMENT)
            ->whereTrigger($event->trigger)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($event, $data) {
                $this->sendSingleUserNotification($notification, $data, $event->data->createdBy, ProposalApprovalMail::class);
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
        return $event->trigger === TriggerModuleName::FEEDBACK_REVISION && $event->data instanceof Assessment;
    }
}
