<?php

namespace App\Domain\Transaction\Enums;

use App\Domain\IAM\Enums\RoleList;
use BenSampo\Enum\Enum;

class PksRolePhase extends Enum
{
    public const TJSL_STAFF_BENEFICIARY = RoleList::TJSL_STAFF;
    public const DH_PIC = RoleList::DH_PIC;
    public const TJSL_STAFF = RoleList::TJSL_STAFF;
}
