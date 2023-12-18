<?php

namespace App\Domain\Notification\Services;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Approval\Models\Approval;
use App\Domain\Notification\Enums\ReminderEvery;
use App\Domain\Notification\Enums\ReminderName;
use App\Domain\Notification\Models\Reminder;
use Carbon\Carbon;
use Carbon\CarbonPeriod;

class ScheduleReminderService
{
    /**
     * Results data for schedule.
     *
     * @var array
     */
    public array $results = [];

    /**
     * Start date
     *
     * @var string
     */
    private string $start_date;

    /**
     * End date
     *
     * @var string
     */
    private string $end_date;

    /**
     * Intervals
     *
     * @var array
     */
    private array $intervals;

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
                        $this->intervals = ReminderEvery::getIntervals($reminder->every);
                        if (config('smi.enable_minutes_schedule')) {
                            $this->start_date = now()->subDay();
                            $this->end_date = now()->addDay();
                        } else {
                            $this->start_date = $reminder->remind_day > 0 ? $approval->updated_at->addDays($reminder->remind_day) : $approval->updated_at;
                            $this->end_date = $approval->updated_at->addDays($reminder->duration_day + $approval_duration_day)->toDateTimeString();
                        }

                        $period = $this->getPeriods();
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

    /**
     * Calculate days from intervals
     *
     * @return int
     */
    private function calculateDaysFromIntervals(): int
    {
        $days = Carbon::parse($this->start_date)->diffInDays($this->end_date);
        $intervals = (int) $this->intervals[0];

        return match ($this->intervals[1]) {
            'minutes' => $days * ((24 / $intervals) * 60),
            'hours' => $days * (24 / $intervals),
            'day' => $days,
            'days' => $days / $intervals,
        };
    }

    /**
     * Get periods
     *
     * @return mixed
     */
    private function getPeriods(): mixed
    {
        $calculateDaysFromIntervals = $this->calculateDaysFromIntervals();

        if ($calculateDaysFromIntervals > CarbonPeriod::NEXT_MAX_ATTEMPTS) {
            $intervals = (int) $this->intervals[0];
            $subtraction = $calculateDaysFromIntervals - CarbonPeriod::NEXT_MAX_ATTEMPTS;
            $addDyas = match ($this->intervals[1]) {
                'minutes' => $subtraction / ((24 / $intervals) * 60),
                'hours' => $subtraction / (24 / $intervals),
                'day', 'days' => $subtraction,
            };

            $this->start_date = Carbon::parse($this->start_date)->addDays($addDyas)->toDateTimeString();
        }

        return CarbonPeriod::create($this->start_date, implode(' ', $this->intervals), $this->end_date)
            ->filter(fn (Carbon $date) => $date->timestamp >= now()->timestamp)
            ->map(fn (Carbon $date) => $date->format('i H d m *'))
            ->current();
    }
}
