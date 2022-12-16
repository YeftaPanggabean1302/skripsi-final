<?php

namespace App\Domain\Transaction\Enums;

use BenSampo\Enum\Enum;

class LegalReviewSubmissionStatus extends Enum
{
    public const DRAFT = 'Draft';
    public const APPROVAL_LEGAL_REVIEW_REQUEST = 'Persetujuan Permohonan Legal Review';
    public const FEEDBACK_LEGAL_REVIEW_REQUEST = 'Masukan Permohonan Legal Review';
    public const ADD_PIC_DH = 'Tambah PIC DH';
    public const UPLOAD_FINAL_LEGAL_REVIEW_REQUEST = 'Upload Final Permohonan Legal Review';
    public const CREATED_LEGAL_REVIEW = 'Pembuatan Legal Review';
}
