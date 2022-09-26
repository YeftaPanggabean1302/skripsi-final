<?php

namespace App\Domain\Transaction\Enums;

use App\Domain\IAM\Enums\RoleList;
use BenSampo\Enum\Enum;

class LegalReviewRolePhase extends Enum
{
    const DH_DIVISION_HEAD = RoleList::DH_DIVISION_HEAD;
    const TJSL_STAFF = RoleList::TJSL_STAFF;
}
