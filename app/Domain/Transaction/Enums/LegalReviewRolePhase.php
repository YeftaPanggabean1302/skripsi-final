<?php

namespace App\Domain\Transaction\Enums;

use App\Domain\IAM\Enums\RoleList;
use BenSampo\Enum\Enum;

class LegalReviewRolePhase extends Enum
{
    const TJSL_STAFF = RoleList::TJSL_STAFF;
}
