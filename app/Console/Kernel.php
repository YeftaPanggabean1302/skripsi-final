<?php

namespace App\Console;

use App\Domain\Notification\Enums\LogChannel;
use App\Domain\Notification\Enums\ReminderName;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Notification\Services\ScheduleReminderService;
use App\Events\ApprovalEvent;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;
use Illuminate\Support\Facades\Log;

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
        $scheduleReminderService = (new ScheduleReminderService())->generatePeriods();
        if (config('smi.send_reminder_on') && count($scheduleReminderService->results) > 0) {
            foreach ($scheduleReminderService->results as $result) {
                if (!empty($result['approval_data']) && !empty($result['reminder_name']) && !empty($result['period'])) {
                    Log::channel(LogChannel::REMINDER)->info("Reminder Approval ID : {$result['approval_data']['id']}");
                    $schedule->call(function () use ($result) {
                        event(new ApprovalEvent(
                            $result['approval_data'],
                            ReminderName::getRolesByModule($result['reminder_name']),
                            TriggerModuleName::APPROVAL,
                            $result['reminder_name'],
                            true
                        ));
                    })->cron($result['period']);
                }
            }
        }

        // PUMK Reminder Start Here
        // $schedule->command("reminderdraftpumk:check")->dailyAt('07:00');
        // $schedule->command("reminderassessmentstuckpumk:check")->dailyAt('07:00');
        $schedule->command("outstanding:dashboard-pumk")->everyTwoHours();
        // $schedule->command("remindercovenantjatuhtempo:check")->weekdays()->at('07:00');

        // Process PUMK notifications every hour
        $schedule->command('notifications:process-pumk')->dailyAt('08:00');
        $schedule->command('statusJadwalAngsuran:set')->dailyAt('07:00');

        // Process TJSL
        $schedule->command('backup:anggaran-tjsl')->lastDayOfMonth()->at('22:00');
        $schedule->command('sektor-penyaluran:regulator-progress-bar-calculation')->hourly();
        $schedule->command('sektor:penyaluran-regulator-donut-chart-calculation')->hourly();
        $schedule->command('covenant:covenant-jatuh-tempo-tjsl')->dailyAt('08:00');
        $schedule->command('covenantdetail:checkstatus')->dailyAt('07:00');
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
