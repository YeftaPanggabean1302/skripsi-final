<?php

namespace App\Listeners\Fpkk;

use App\Domain\Notification\Generates\BodyTemplateFpkkModule;
use App\Events\ApprovalEvent;
use App\Mail\FpkkApprovalMail;
use App\Domain\Proposal\Models\Fpkk;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Contracts\Queue\ShouldQueue;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Shareds\Traits\TriggerApproveNotificationContract;

class FpkkFeedbackRevisionListener implements ShouldQueue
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
        $data = (new BodyTemplateFpkkModule($event))->feedbackRevision()->get();

        NotificationSetting::with('to')
            ->whereModule(ModuleName::FPKK)
            ->whereTrigger($event->trigger)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($event, $data) {
                $this->sendSingleUserNotification($notification, $data, $event->data->createdBy, FpkkApprovalMail::class);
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
        return $event->trigger === TriggerModuleName::FEEDBACK_REVISION && $event->data instanceof Fpkk;
    }
}
