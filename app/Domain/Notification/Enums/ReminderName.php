<?php

namespace App\Domain\Notification\Enums;

use BenSampo\Enum\Enum;

class ReminderName extends Enum
{
    const PENYELESAIAN_FSA = 'Penyelesaian FSA';
    const PENYELESAIAN_SURVEY_LAPANGAN = 'Penyelesaian Survey Lapangan';
    const PENYELESAIAN_ASSESSMENT = 'Penyelesaian Assessment';
    const PENYELESAIAN_MEMO_PENYALURAN = 'Penyelesaian Memo Penyaluran';
    const PENYELESAIAN_FPKK = 'Penyelesaian FPKK';
    const PENYELESAIAN_MEMO_PERMINTAAN_LEGAL_REVIEW = 'Penyelesaian Memo Permintaan Legal Review';
    const PENYELESAIAN_LEGAL_REVIEW = 'Penyelesaian Legal Review';
    const PENYELESAIAN_PKS = 'Penyelesaian PKS';
    const PENYELESAIAN_BAST = 'Penyelesaian BAST';
    const PENYELESAIAN_SPM_PUM = 'Penyelesaian SPM/PUM';
}
