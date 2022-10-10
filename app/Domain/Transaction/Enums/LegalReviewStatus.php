<?php

namespace App\Domain\Transaction\Enums;

use BenSampo\Enum\Enum;

class LegalReviewStatus extends Enum
{
    const DRAFT = 'Draft';
    const APPROVAL_LEGAL_REVIEW = 'Persetujuan Legal Review';
    const FEEDBACK_LEGAL_REVIEW = 'Masukan Legal Review';
    const LEGAL_REVIEW_APPROVED_FROM_KADIV_DH = 'Legal Review Disetujui Kadiv DH';
    const LEGAL_REVIEW_APPROVED_FROM_RECEIVER = 'Legal Review Disetujui Penerima';
    const PROCESS_UPDATE_PKS = 'Proses Update PKS';
    const UPLOAD_FINAL_LEGAL_REVIEW = 'Upload Final Legal Review';
}
