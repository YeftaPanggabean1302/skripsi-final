<?php

namespace App\Domain\Proposal\Enums;

use BenSampo\Enum\Enum;

class ConditionType extends Enum
{
    const PROJECT_IS_IN_OPERATION = 'Proyek Sudah Operasi';
    const GREENFIELD_PROJECT = 'Proyek Greenfield';
}
