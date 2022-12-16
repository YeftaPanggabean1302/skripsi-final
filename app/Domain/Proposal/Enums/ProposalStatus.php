<?php

namespace App\Domain\Proposal\Enums;

use BenSampo\Enum\Enum;

class ProposalStatus extends Enum
{
    const PROCESS = 'Proses';
    const APPROVAL = 'Persetujuan';
    const DRAFT = 'Draft';
    const FEEDBACK = 'Masukan';
    const UPLOAD_FINAL = 'Upload Final';
    const REJECTED = 'Ditolak';
    const DONE = 'Done';
}
