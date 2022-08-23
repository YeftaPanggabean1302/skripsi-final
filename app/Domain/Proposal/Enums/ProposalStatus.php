<?php

namespace App\Domain\Proposal\Enums;

use BenSampo\Enum\Enum;

class ProposalStatus extends Enum
{
    const PROCESS = 'Proses';
    const DRAFT = 'Draft';
    const APPROVAL = 'Approval';
    const UPLOAD = 'Upload';
    const DONE = 'Done';
}
