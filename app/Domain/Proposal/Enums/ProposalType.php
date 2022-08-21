<?php

namespace App\Domain\Proposal\Enums;

use BenSampo\Enum\Enum;

class ProposalType extends Enum
{
    const TJSL = 'TJSL';
    const SMI_SHARE = 'SMI Berbagi';

    /**
     * @param string $type
     * @return string|null
     */
    public static function status(string $type): null|string
    {
        if ($type === self::TJSL) {
            return ProposalPhaseType::FSA;
        }

        if ($type === self::SMI_SHARE) {
            return ProposalPhaseType::SURVEY;
        }

        return null;
    }
}
