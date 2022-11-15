<?php

namespace App\Http\Controllers\Notification;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /**
     * Mark the notification as read
     *
     * @param Request $request
     * @param string $id
     * @return \Illuminate\Http\Response
     */
    public function markAsRead(Request $request, $id)
    {
        $isFound = false;

        foreach (auth()->user()->unreadNotifications as $notification) {
            if ($notification->id == $id) {
                $notification->markAsRead();
                $isFound = true;
            }
        }

        abort_if(!$isFound || empty($request->link_original), 404);

        return redirect()->to($request->link_original);
    }
}
