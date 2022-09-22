<?php

namespace App\Domain\Proposal\Enums;

use BenSampo\Enum\Enum;

class FpkkBudgetThreshold extends Enum
{
    const FIVE_HUNDRED_MILLION = 500000000;
    const TWO_HUNDRED_MILLION = 200000000;
    const ONE_HUNDRED_MILLION = 100000000;
    const FIFTY_MILLION = 50000000;
}
