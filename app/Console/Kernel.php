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
    protected function schedule(Schedule $schedule)
    {
        $approvals = Approval::where('state', ApprovalState::PENDING)->get();
        if ($approvals->count() > 0) {
            foreach ($approvals as $approval) {
                $module_name = ReminderName::getModuleNamePerModel($approval->module_type);
                if ($reminder = Reminder::whereName($module_name)->whereIsActive(true)->first()) {
                    if ($data = $approval->module_type::find($approval->module_id)) {
                        $approval_duration_day = $approval->updated_at->diffInDays(now());
                        if ($approval_duration_day <= $reminder->duration_day && $approval_duration_day >= $reminder->remind_day) {
                            if ($reminder->is_repeat) {
                                $schedule->call(function () use ($data, $reminder) {
                                    event(new ApprovalEvent($data, ReminderName::getRolesByModule($reminder->name), TriggerModuleName::APPROVAL));
                                })->cron(ReminderEvery::getCronJob($reminder->every));
                            } else {
                                $schedule->command('smi:approval-reminder')->at('06:00');
                            }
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
