<?php

namespace App\Domain\Transaction\Enums;

use App\Domain\IAM\Enums\RoleList;
use BenSampo\Enum\Enum;

class LegalReviewSubmissionRolePhase extends Enum
{
    const TJSL_FUNCTION_HEAD = RoleList::TJSL_FUNCTION_HEAD;
    const DH_TEAM_LEADER = RoleList::DH_TEAM_LEADER;
}
