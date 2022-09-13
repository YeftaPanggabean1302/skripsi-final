<?php

namespace App\Domain\Proposal\Enums;

use BenSampo\Enum\Enum;

class ProposalPhaseType extends Enum
{
    const FSA = 'FSA';
    const SURVEY = 'SURVEY';
    const ASSESSMENT = 'ASSESSMENT';
    const AGREEMENT = 'AGREEMENT';
    const UPLOAD_FINAL = 'UPLOAD FINAL';
    const DONE = 'DONE';
}
