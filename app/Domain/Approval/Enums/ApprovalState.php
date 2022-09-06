<?php

namespace App\Domain\Approval\Enums;

use BenSampo\Enum\Enum;

class ApprovalState extends Enum
{
    const PENDING = 'Ditunda';
    const APPROVED = 'Disetujui';
    const REJECTED = 'Ditolak';
    const REVISION = 'Direvisi';
}
