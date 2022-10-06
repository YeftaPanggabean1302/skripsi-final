<?php

namespace App\Domain\Notification\Enums;

use BenSampo\Enum\Enum;

class TriggerStatus extends Enum
{
    const ACTIVE = 'Aktif';
    const INACTIVE = 'Tidak Aktif';
}
