<?php

namespace App\Domain\Notification\Enums;

use BenSampo\Enum\Enum;

class TriggerModuleName extends Enum
{
    const APPROVAL = 'Persetujuan';
    const APPROVED_REJECTED = 'Disetujui/Ditolak';
    const FEEDBACK_REVISION = 'Masukan/Direvisi';
}
