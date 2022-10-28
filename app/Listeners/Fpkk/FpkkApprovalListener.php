<?php

namespace App\Listeners\Fpkk;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Generates\BodyTemplateFpkkModule;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Proposal\Models\Fpkk;
use App\Events\ApprovalEvent;
use App\Mail\FpkkApprovalMail;
use App\Notifications\ViaEmailNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Notification;

class FpkkApprovalListener implements ShouldQueue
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
            ->whereModule(ModuleName::FPKK)
            ->whereTrigger($event->trigger)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($event) {
                $data = (new BodyTemplateFpkkModule($event))->get();
                if ($notification->to) {
                    $notification->to->notify(new ViaEmailNotification(
                        FpkkApprovalMail::class,
                        $data,
                        $notification
                    ));
                } else {
                    $users = User::hasRoleName($event->role)->get();
                    Notification::send($users, new ViaEmailNotification(
                        FpkkApprovalMail::class,
                        $data,
                        $notification
                    ));
                }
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
            $event->trigger === TriggerModuleName::APPROVAL &&
            $event->data instanceof Fpkk;
    }
}
