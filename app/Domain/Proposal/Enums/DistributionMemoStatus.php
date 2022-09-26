<?php

namespace App\Domain\Proposal\Enums;

use BenSampo\Enum\Enum;

class DistributionMemoStatus extends Enum
{
    const DRAFT = 'Draft Memo';
    const NEED_APPROVAL = 'Need Approval';
    const APPROVED = 'Approved Memo';
    const REJECTED = 'Rejected Memo';
    const FEEDBACK = 'Feedback';
}
