<?php

namespace App\Listeners\Bast;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Generates\BodyTemplateBastModule;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Proposal\Models\Bast;
use App\Events\ApprovalEvent;
use App\Mail\BastApprovalMail;
use App\Notifications\ViaEmailNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Notification;

class BastApprovalListener implements ShouldQueue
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
            ->whereModule(ModuleName::BAST)
            ->whereTrigger($event->trigger)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($event) {
                $data = (new BodyTemplateBastModule($event))->get();
                if ($notification->to) {
                    $notification->to->notify(new ViaEmailNotification(
                        BastApprovalMail::class,
                        $data,
                        $notification
                    ));
                } else {
                    $users = User::hasRoleName($event->role)->get();
                    Notification::send($users, new ViaEmailNotification(
                        BastApprovalMail::class,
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
            $event->data instanceof Bast;
    }
}
