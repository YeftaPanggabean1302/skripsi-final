<?php

namespace App\Domain\Proposal\Enums;

use App\Domain\IAM\Enums\RoleList;
use BenSampo\Enum\Enum;

class AssessmentRolePhase extends Enum
{
    const TJSL_COORDINATOR = RoleList::TJSL_COORDINATOR;
    const TJSL_FUNCTION_HEAD = RoleList::TJSL_FUNCTION_HEAD;
}
