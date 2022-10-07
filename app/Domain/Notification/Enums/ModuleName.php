<?php

namespace App\Domain\Notification\Enums;

use BenSampo\Enum\Enum;

class ModuleName extends Enum
{
    const PROPOSAL = 'Proposal';
    const DISTRIBUTION_MEMO = 'Memo Penyaluran';
    const FPKK = 'FPKK';
    const SUBMISSION_LEGAL_REVIEW = 'Pengajuan Legal Review';
    const LEGAL_REVIEW = 'Legal Review';
    const PKS = 'PKS';
    const BAST = 'BAST';
    const SPM_PUM = 'SPM/PUM';
}
