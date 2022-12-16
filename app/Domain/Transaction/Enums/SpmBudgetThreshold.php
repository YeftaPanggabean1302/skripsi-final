<?php

namespace App\Domain\Transaction\Enums;

use BenSampo\Enum\Enum;

class SpmBudgetThreshold extends Enum
{
    const FIVE_HUNDRED_MILLION = 500000000;
    const TWO_HUNDRED_MILLION = 200000000;
}
