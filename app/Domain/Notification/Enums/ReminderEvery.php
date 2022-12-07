<?php

namespace App\Domain\Notification\Enums;

use BenSampo\Enum\Enum;

class ReminderEvery extends Enum
{
    public const HOURS_6 = '6 Jam';
    public const HOURS_12 = '12 Jam';
    public const DAY_1 = '1 Hari';
    public const DAYS_2 = '2 Hari';

    /**
     * Get intervals for reminder
     *
     * @param string $every
     * @return array
     */
    public static function getIntervals(string $every): array
    {
        $results = [];

        switch ($every) {
            case self::HOURS_6:
                $results = [6, 'hours'];
                break;
            case self::HOURS_12:
                $results = [12, 'hours'];
                break;
            case self::DAY_1:
                $results = [1, 'day'];
                break;
            case self::DAYS_2:
                $results = [2, 'days'];
                break;
        }

        if (config('smi.enable_minutes_schedule')) {
            $minutes = (int)config('smi.minutes_schedule');
            $results = [$minutes, 'minutes'];
        }

        return $results;
    }
}
