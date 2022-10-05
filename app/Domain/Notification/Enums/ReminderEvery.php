<?php

namespace App\Domain\Notification\Enums;
use BenSampo\Enum\Enum;

class ReminderEvery extends Enum
{
    const HOURS_6 = '6 Jam';
    const HOURS_12 = '12 Jam';
    const DAY_1 = '1 Hari';
    const DAYS_2 = '2 Hari';
}
