<?php

namespace App\Domain\Transaction\Enums;

use BenSampo\Enum\Enum;

class LegalReviewSubmissionStatus extends Enum
{
    const DRAFT = 'Draft';
    const APPROVAL_LEGAL_REVIEW_REQUEST = 'Persetujuan Permohonan Legal Review';
    const FEEDBACK_LEGAL_REVIEW_REQUEST = 'Masukan Permohonan Legal Review';
    const APPROVED_LEGAL_REVIEW_REQUEST = 'Disetujui Permohonan Legal Review';
    const ADD_PIC_DH = 'Tambah PIC DH';
    const UPLOAD_FINAL_LEGAL_REVIEW_REQUEST = 'Upload Final Permohonan Legal Review';
    const CREATED_LEGAL_REVIEW = 'Pembuatan Legal Review';
}
