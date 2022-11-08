<?php

namespace App\Console;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Approval\Models\Approval;
use App\Domain\Notification\Enums\ReminderEvery;
use App\Domain\Notification\Enums\ReminderName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Models\Reminder;
use App\Events\ApprovalEvent;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;

class Kernel extends ConsoleKernel
{
    /**
     * The Artisan commands provided by your application.
     *
     * @var array
     */
    protected $commands = [
        //
    ];

    /**
     * Define the application's command schedule.
     *
     * @param  \Illuminate\Console\Scheduling\Schedule  $schedule
     * @return void
     */
    protected function schedule(Schedule $schedule): void
    {
        $approvals = Approval::whereState(ApprovalState::PENDING)->get();
        if ($approvals->count() > 0) {
            foreach ($approvals as $approval) {
                $module_name = ReminderName::getModuleNamePerModel($approval->module_type);
                $reminder = Reminder::whereName($module_name)->whereIsActive(true)->first();
                $approval_data = $approval->module_type::find($approval->module_id);

                if ($reminder && $approval_data) {
                    $approval_duration_day = $approval->updated_at->diffInDays(now());
                    if ($approval_duration_day <= $reminder->duration_day && $approval_duration_day >= $reminder->remind_day) {
                        if ($reminder->is_repeat) {
                            $schedule->call(function () use ($approval_data, $reminder) {
                                event(new ApprovalEvent($approval_data, ReminderName::getRolesByModule($reminder->name), TriggerModuleName::APPROVAL, $reminder->name, true));
                            })->at(config('smi.send_reminder_time'))->cron(ReminderEvery::getCronJob($reminder->every));
                        } else {
                            $schedule->call(function () use ($approval_data, $reminder) {
                                event(new ApprovalEvent($approval_data, ReminderName::getRolesByModule($reminder->name), TriggerModuleName::APPROVAL, $reminder->name, true));
                            })->at(config('smi.send_reminder_time'));
                        }
                    }
                }
            }
        }
    }

    /**
     * Register the commands for the application.
     *
     * @return void
     */
    protected function commands()
    {
        $this->load(__DIR__.'/Commands');

        require base_path('routes/console.php');
    }
}
