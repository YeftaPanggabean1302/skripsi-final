<?php

namespace App\Listeners;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Events\ApprovalEvent;
use App\Mail\ProposalApprovalMail;
use App\Notifications\ViaEmailNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Str;

class ProposalApprovalNotification implements ShouldQueue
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
     * @param  ApprovalEvent  $event
     * @return void
     */
    public function handle(ApprovalEvent $event): void
    {
        $data = $this->setData($event);
        $users = User::hasRoleName($event->role)->get();

        NotificationSetting::with('to')
            ->whereModule(ModuleName::PROPOSAL)
            ->whereIsActive(true)
            ->get()
            ->each(function (NotificationSetting $notification) use ($data, $users) {
                if (config('smi.send_notification_email') && $notification->is_email) {
                    if ($notification->to) {
                        $notification->to->notify(new ViaEmailNotification(
                            ProposalApprovalMail::class,
                            $data,
                            $notification
                        ));
                    } else {
                        Notification::send($users, new ViaEmailNotification(
                            ProposalApprovalMail::class,
                            $data,
                            $notification
                        ));
                    }
                }
            });
    }

    /**
     * Set data
     *
     * @param $event
     * @return array
     */
    private function setData($event): array
    {
        $phase = Str::lower($event->data->proposal->phase);

        return [
            'phase' => $event->data->proposal->phase,
            'url' => "/proposals/{$event->data->proposal->id}/$phase-detail/{$event->data->id}",
            'data' => [
                'proposal_number' => $event->data->proposal->proposal_number,
                'proposal_title' => $event->data->proposal->title,
            ],
        ];
    }
}
