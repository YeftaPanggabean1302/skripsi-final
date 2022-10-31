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
     * @return \Illuminate\Http\Response
     */
    public function markAsRead(Request $request, $id)
    {
        auth()->user()->notifications->where('id', $id)->markAsRead();

        return response()->json(['success' => true]);
    }
}
