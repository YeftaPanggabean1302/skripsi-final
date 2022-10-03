<?php

namespace App\Domain\Transaction\Enums;

use BenSampo\Enum\Enum;

class DraftPksStatusEnum extends Enum
{
    const DRAFT = 'Draft';
    const LEGAL_REVIEW_REQUEST = 'Permohonan Legal Review';
}
