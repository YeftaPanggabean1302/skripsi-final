<?php

namespace App\Domain\Transaction\Enums;

use App\Domain\IAM\Enums\RoleList;
use BenSampo\Enum\Enum;

class PksRolePhase extends Enum
{
    const TJSL_STAFF = RoleList::TJSL_STAFF;
    const TJSL_FUNCTION_HEAD = RoleList::TJSL_FUNCTION_HEAD;
}
