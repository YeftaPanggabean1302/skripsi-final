<?php

namespace App\Domain\MasterData\Enums;

use BenSampo\Enum\Enum;

final class TemplateFormNameType extends Enum
{
    const FSA = 'FSA (Form Screening Awal)';
    const FIELD_SURVEY = 'Survey Lapangan';
    const ASSESSMENT = 'Assessment';
    const DISTRIBUTION_MEMO = 'Memo Penyaluran';
    const FPKK = 'FPKK';
    const MEMO_REQUEST_LEGAL_REVIEW = 'Memo Permintaan Legal Review';
    const LEGAL_REVIEW = 'Legal Review';
    const VERBAL_SHEET = 'Lembar Verbal';
    const PKS = 'PKS';
    const BAST = 'BAST';
    const SPM_PUM = 'SPM/PUM';
    const PROGRAM_MONITORING_EVALUATION = 'Evaluasi Pemantauan Program';
}
