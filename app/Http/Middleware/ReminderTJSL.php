<?php

namespace App\Http\Middleware;

use App\Domain\TJSL\Notification\ReminderTJSl as NotificationReminderTJSl;
use Carbon\Carbon;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ReminderTJSL
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure(\Illuminate\Http\Request): (\Illuminate\Http\Response|\Illuminate\Http\RedirectResponse)  $next
     * @return \Illuminate\Http\Response|\Illuminate\Http\RedirectResponse
     */
    public function handle(Request $request, Closure $next)
    {
        // Get reminder list!
        $cUser = Auth::user();
        $listReminder = NotificationReminderTJSl::where(function ($query) use ($cUser) {
            $query->whereRaw('EXISTS (
                    SELECT 1 FROM OPENJSON(to_role) WHERE value = ?
                )', [$cUser->role_id])
                ->orWhereRaw('EXISTS (
                    SELECT 1 FROM OPENJSON(to_user) WHERE value = ?
                )', [$cUser->id])
                ->orWhere(function ($q) {
                    // include notifications that are not targeted (both null)
                    $q->whereNull('to_role')->whereNull('to_user');
                });
        })
            ->orderBy('created_at', 'DESC')
            ->limit(10)
            ->get(['id', 'requestable_id', 'message', 'created_at'])
            ->toArray();

        $reminders = [];

        if (!empty($listReminder)):
            // Serialize
            foreach ($listReminder as $key => $value) :

                // Define the specific date to compare
                $specificDate = Carbon::parse(date("Y-m-d H:i:s", strtotime($value['created_at'])))->format("Y-m-d H:i:s");
                $times = "";

                // Get the current date and time
                $currentDate = Carbon::now();

                // Calculate the difference in minutes
                $intervalSeconds = $currentDate->diffInSeconds($specificDate);
                $intervalMinutes = $currentDate->diffInMinutes($specificDate);
                $intervalHours   = $currentDate->diffInHours($specificDate);
                $intervalDays    = $currentDate->diffInDays($specificDate);

                if ($intervalSeconds > 0):
                    $times = "Beberapa detik yang lalu";
                endif;

                if ($intervalMinutes > 0):
                    $times = $intervalMinutes . " menit yang lalu";
                endif;

                if ($intervalHours > 0):
                    $times = $intervalHours . " jam yang lalu";
                endif;

                if ($intervalDays > 0):
                    $times = $intervalDays . " hari yang lalu";
                endif;

                // Make new reminder list!
                $reminders[] = [
                    "id"                    => $value["id"].date("ymdis", strtotime($value['created_at'])),
                    "requestable_id"        => $value["requestable_id"] ?? null,
                    "messages"              => $value["message"],
                    "time"                  => $times
                ];


            endforeach;

            Inertia::share('reminder', $reminders);
        endif;

        return $next($request);
    }
}
