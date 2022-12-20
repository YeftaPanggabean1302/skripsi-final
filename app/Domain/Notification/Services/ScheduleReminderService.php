<?php

namespace App\Domain\Notification\Services;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Approval\Models\Approval;
use App\Domain\Notification\Enums\ReminderEvery;
use App\Domain\Notification\Enums\ReminderName;
use App\Domain\Notification\Models\Reminder;
use Carbon\CarbonPeriod;
use Illuminate\Support\Carbon;

class ScheduleReminderService
{
    /**
     * Results data for schedule.
     *
     * @var array
     */
    public array $results = [];

    /**
     * Generate periods for reminder
     *
     * @return self
     */
    public function generatePeriods(): self
    {
        Approval::whereState(ApprovalState::PENDING)
            ->get()
            ->map(function (Approval $approval) {
                $module_name = ReminderName::getModuleNamePerModel($approval->module_type);
                $reminder = Reminder::whereName($module_name)->whereIsActive(true)->first();
                $approval_data = $approval->module_type::find($approval->module_id);
                $approval_duration_day = ceil($approval->updated_at->floatDiffInDays(now()));

                if ($reminder && $approval_data && $approval_duration_day >= $reminder->remind_day) {
                    if ($reminder->is_repeat) {
                        $intervals = ReminderEvery::getIntervals($reminder->every);
                        if (config('smi.enable_minutes_schedule')) {
                            $start_date = now()->subDay();
                            $end_date = now()->addDay();
                        } else {
                            $start_date = $reminder->remind_day > 0 ? $approval->updated_at->addDays($reminder->remind_day) : $approval->updated_at;
                            $end_date = $approval->updated_at->addDays($reminder->duration_day + $approval_duration_day)->toDateTimeString();
                        }

                        $period = CarbonPeriod::create($start_date, implode(' ', $intervals), $end_date)
                            ->filter(fn (Carbon $date) => $date->timestamp >= now()->timestamp)
                            ->map(fn (Carbon $date) => $date->format('i H d m *'))
                            ->current();
                    } else {
                        $period = $reminder->remind_day > 0
                            ? $approval->updated_at->addDays($reminder->remind_day)->format('i H d m *')
                            : $approval->updated_at->format('i H d m *');
                    }

                    $this->results[] = [
                        'reminder_name' => $module_name,
                        'period' => $period,
                        'approval_data' => $approval_data,
                    ];
                }
            });

        return $this;
    }
}
