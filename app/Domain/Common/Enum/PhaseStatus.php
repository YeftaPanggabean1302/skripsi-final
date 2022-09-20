<?php

namespace App\Domain\Proposal\Enums;

use BenSampo\Enum\Enum;

class PhaseStatus extends Enum
{
    const PENDING = 'Pending';
    const APPROVED = 'Approved';
    const FEEDBACK = 'Feedback';
}
