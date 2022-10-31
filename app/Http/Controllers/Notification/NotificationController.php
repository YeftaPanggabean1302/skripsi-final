<?php

namespace App\Http\Controllers\Notification;

use App\Http\Controllers\Controller;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /**
     * Mark the notification as read
     *
     * @param Request $request
     * @return \Illuminate\Http\Response
     */
    public function markAsRead(Request $request, $id)
    {
        foreach (auth()->user()->unreadNotifications as $notification) {
            if ($notification->id == $id) {
                $notification->markAsRead();
            }
        }

        return redirect()->to($request->link_original);
    }
}
