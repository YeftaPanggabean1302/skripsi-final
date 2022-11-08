<?php

namespace App\Domain\Transaction\Enums;

use BenSampo\Enum\Enum;

class PksStatusEnum extends Enum
{
    const DRAFT = 'Draft PKS';
    const PKS_APPROVAL = 'Persetujuan PKS';
    const PKS_FEEDBACK = 'Feedback PKS';
    const PKS_UPLOAD_FINAL = 'Upload Final PKS';
    const PKS_APPROVED = 'PKS Disetujui';
    const PKS_UPLOAD_VERBAL = 'Upload Lembar Verbal';
}
