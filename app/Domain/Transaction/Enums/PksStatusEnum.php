<?php

namespace App\Domain\Transaction\Enums;

use BenSampo\Enum\Enum;

class PksStatusEnum extends Enum
{
    const DRAFT = 'Draft';
    const LEGAL_REVIEW_REQUEST = 'Permohonan Legal Review';
}
