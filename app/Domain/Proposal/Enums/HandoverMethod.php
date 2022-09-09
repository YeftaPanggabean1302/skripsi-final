<?php

namespace App\Domain\Proposal\Enums;

use BenSampo\Enum\Enum;

class HandoverMethod extends Enum
{
    const WITH_INAUGURATION = 'Dengan Peresmian';
    const WITHOUT_INAUGURATION = 'Tanpa Peresmian';
}
