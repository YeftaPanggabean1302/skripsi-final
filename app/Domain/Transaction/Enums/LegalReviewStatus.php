<?php

namespace App\Domain\Transaction\Enums;

use BenSampo\Enum\Enum;

class LegalReviewStatus extends Enum
{
    public const DRAFT = 'Draft';
    public const APPROVAL_LEGAL_REVIEW = 'Persetujuan Legal Review';
    public const FEEDBACK_LEGAL_REVIEW = 'Masukan Legal Review';
    public const LEGAL_REVIEW_UPLOAD_FINAL = 'Upload Final Legal Review';
    public const PROCESS_UPDATE_PKS = 'Proses Update PKS';
}
