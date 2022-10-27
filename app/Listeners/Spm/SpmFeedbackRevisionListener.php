<?php

namespace App\Listeners\Spm;

use App\Domain\Notification\Generates\BodyTemplateSpmModule;
use App\Events\ApprovalEvent;
use App\Mail\SpmApprovalMail;
use Illuminate\Queue\InteractsWithQueue;
use App\Notifications\ViaEmailNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Transaction\Models\Spm;

class SpmFeedbackRevisionListener implements ShouldQueue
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
            ->whereModule(ModuleName::SPM_PUM)
            ->whereTrigger($event->trigger)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($event) {
                $data = (new BodyTemplateSpmModule($event))->feedbackRevision()->get();
                $event->data->createdBy->notify(new ViaEmailNotification(
                    SpmApprovalMail::class,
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
            $event->data instanceof Spm;
    }
}
