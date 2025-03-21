<?php

namespace App\Http\Middleware;

use App\Domain\PUMK\Reminder\ReminderModel;
use App\Domain\PUMK\Reminder\Traits\CheckPermission;
use Carbon\Carbon;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ReminderPUMK
{
    use CheckPermission;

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
        $listReminder = ReminderModel::where(function ($query) use ($cUser) {
            $query->whereRaw('EXISTS (
                SELECT 1
                FROM OPENJSON(to_role)
                WHERE value = ?
            )', [$cUser->role_id])
            ->orWhereNull('to_role');
        })
        ->orderBy("created_at", "DESC")->limit(10)->get(['id', 'ids_primary_module', 'messages', "created_at"])->toArray();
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

                if($intervalSeconds > 0):
                    $times = "Beberapa detik yang lalu";
                endif;

                if($intervalMinutes > 0):
                    $times = $intervalMinutes. " menit yang lalu";
                endif;

                if($intervalHours > 0):
                    $times = $intervalHours. " jam yang lalu";
                endif;

                if($intervalDays > 0):
                    $times = $intervalDays. " hari yang lalu";
                endif;

                // Make new reminder list!
                $reminders[] = [
                    "id"                    => $value["id"],
                    "ids_primary_module"    => $value["ids_primary_module"],
                    "messages"              => $value["messages"],
                    "time"                  => $times
                ];


            endforeach;

            Inertia::share('reminder', $reminders);
        endif;

        return $next($request);
    }
}
