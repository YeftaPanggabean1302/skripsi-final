<?php

namespace App\Listeners\Proposal;

use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Proposal\Models\Fsa;
use App\Events\ApprovalEvent;
use App\Notifications\ViaEmailNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class FsaApprovalNotification implements ShouldQueue
{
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
    public function handle(ApprovalEvent $event)
    {
        if ($event->data instanceof Fsa) {
            $data = [
                'title' => 'FSA',
                'url' => "/proposals/{$event->data->proposal_id}/fsa-detail/{$event->data->id}",
            ];

            NotificationSetting::with('to')
                ->whereModule(ModuleName::PROPOSAL)
                ->whereIsActive(true)
                ->get()
                ->each(function (NotificationSetting $notification) use ($data) {
                    if ($notification->is_email) {
                        $notification->to->notify(new ViaEmailNotification($data, $notification));
                    }
                });
        }
    }
}
