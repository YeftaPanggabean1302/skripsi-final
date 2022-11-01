<?php

namespace App\Domain\Notification\Enums;

use BenSampo\Enum\Enum;

class ReminderEvery extends Enum
{
    public const HOURS_6 = '6 Jam';
    public const HOURS_12 = '12 Jam';
    public const DAY_1 = '1 Hari';
    public const DAYS_2 = '2 Hari';

    public static function getCronJob(string $every): string
    {
        $conJob = null;

        switch ($every) {
            case self::HOURS_6:
                $conJob = '0 */6 * * *';
                break;
            case self::HOURS_12:
                $conJob = '0 */12 * * *';
                break;
            case self::DAY_1:
                $conJob = '0 0 */1 * *';
                break;
            case self::DAYS_2:
                $conJob = '0 0 */2 * *';
                break;
        }

        return $conJob;
    }
}
