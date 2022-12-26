<?php

namespace App\Domain\Transaction\Enums;

use App\Domain\IAM\Enums\RoleList;
use BenSampo\Enum\Enum;

class LegalReviewRolePhase extends Enum
{
    const TJSL_STAFF_1 = RoleList::TJSL_STAFF;
    const TJSL_STAFF_2 = RoleList::TJSL_STAFF;
}
