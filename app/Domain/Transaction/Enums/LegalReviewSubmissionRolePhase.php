<?php

namespace App\Domain\Transaction\Enums;

use App\Domain\IAM\Enums\RoleList;
use BenSampo\Enum\Enum;

class LegalReviewSubmissionRolePhase extends Enum
{
    public const DH_TEAM_LEADER = RoleList::DH_TEAM_LEADER;
}
