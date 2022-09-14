<?php

namespace App\Listeners;

use App\Domain\IAM\Applications\UserCrudApplication;
use App\Notifications\NewFsaNotification;
use Illuminate\Support\Facades\Notification;

class SendNewFsaNotification
{
    public function __construct(
        private readonly UserCrudApplication $userCrudApplication,
    )
    {
    }

    /**
     * Handle the event.
     *
     * @param  object  $proposal
     * @return void
     */
    public function handleFsaNotif($proposal)
    {
        $koor = $this->userCrudApplication->findRole(3);

        Notification::send($koor, new NewFsaNotification($proposal));
    }

    public function readFsaNotif(int $id) 
    {
        $notification = auth()->user()->unreadNotifications;
        $notification->when($id, function ($query) use ($id) {
            return $query->where('id', $id);
        })
        ->markAsRead();
    }
}