<?php

namespace App\Domain\Proposal\Enums;

use BenSampo\Enum\Enum;

class ProposalPhaseType extends Enum
{
    const FSA = 'FSA';
    const SURVEY = 'SURVEY';
    const ASSESSMENT = 'ASSESSMENT';
    const DONE = 'DONE';
    const REJECTED = 'DITOLAK';
}
