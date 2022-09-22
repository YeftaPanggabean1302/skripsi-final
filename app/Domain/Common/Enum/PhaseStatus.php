<?php

namespace App\Domain\Common\Enum;

use BenSampo\Enum\Enum;

class PhaseStatus extends Enum
{
    const PENDING = 'Pending';
    const APPROVED = 'Approved';
    const FEEDBACK = 'Feedback';
}
