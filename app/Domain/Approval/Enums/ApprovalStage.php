<?php

namespace App\Domain\Approval\Enums;

use BenSampo\Enum\Enum;

class ApprovalStage extends Enum
{
    const PENDING = 'Tentunda';
    const APPROVED = 'Disetujui';
    const REJECTED = 'Ditolak';
}
