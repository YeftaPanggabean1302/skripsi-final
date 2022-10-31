<?php

namespace App\Listeners\Pks;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Generates\BodyTemplatePksModule;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Transaction\Models\Pks;
use App\Events\ApprovalEvent;
use App\Mail\PksApprovalMail;
use App\Shareds\Traits\TriggerApproveNotificationContract;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class PksApprovalListener implements ShouldQueue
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
        $data = (new BodyTemplatePksModule($event))->get();
        $users = User::hasRoleName($event->role)->get();

        NotificationSetting::with('to')
            ->whereModule(ModuleName::PKS)
            ->whereTrigger($event->trigger)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($data, $users) {
                $this->sendManyUsersNotification($notification, $data, $users, PksApprovalMail::class);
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
        return $event->trigger === TriggerModuleName::APPROVAL && $event->data instanceof Pks;
    }
}
