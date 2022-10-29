<?php

namespace App\Listeners\DistributionMemo;

use App\Domain\Notification\Generates\BodyTemplateDistributionMemoModule;
use App\Events\ApprovalEvent;
use Illuminate\Queue\InteractsWithQueue;
use App\Mail\DistributionMemoApprovalMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Shareds\Traits\TriggerApproveNotificationContract;

class DistributionMemoApprovedRejectedListener implements ShouldQueue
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
        $data = (new BodyTemplateDistributionMemoModule($event))->approvedRejected()->get();

        NotificationSetting::with('to')
            ->whereModule(ModuleName::DISTRIBUTION_MEMO)
            ->whereTrigger($event->trigger)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($event, $data) {
                $this->sendSingleUserNotification($notification, $data, $event->data->createdBy, DistributionMemoApprovalMail::class);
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
        return $event->trigger === TriggerModuleName::APPROVED_REJECTED && $event->data instanceof DistributionMemo;
    }
}
