<?php

namespace App\Listeners\Proposal;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Generates\BodyTemplateProposalModule;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Survey;
use App\Events\ApprovalEvent;
use App\Mail\ProposalApprovalMail;
use App\Notifications\ViaEmailNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Notification;

class ProposalApprovalListener implements ShouldQueue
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
            ->whereModule(ModuleName::PROPOSAL)
            ->whereTrigger($event->trigger)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($event) {
                $data = (new BodyTemplateProposalModule($event))->get();
                if ($notification->to) {
                    $notification->to->notify(new ViaEmailNotification(
                        ProposalApprovalMail::class,
                        $data,
                        $notification
                    ));
                } else {
                    $users = User::hasRoleName($event->role)->get();
                    Notification::send($users, new ViaEmailNotification(
                        ProposalApprovalMail::class,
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
            (
                $event->data instanceof Fsa ||
                $event->data instanceof Survey ||
                $event->data instanceof Assessment
            );
    }
}
