<?php

namespace App\Domain\Common\Enums;

use BenSampo\Enum\Enum;

class PhaseStatus extends Enum
{
    const PENDING = 'Pending';
    const APPROVED = 'Approved';
    const FEEDBACK = 'Feedback';
    const REJECTED = 'Rejected';
}
