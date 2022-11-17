<?php

namespace App\Domain\Notification\Enums;

use BenSampo\Enum\Enum;

class NotificationMessageStatus extends Enum
{
    const PROCESS = 'Proses';
    const APPROVAL = 'Persetujuan';
    const APPROVED = 'Disetujui';
    const REJECTED = 'Ditolak';
    const FEEDBACK = 'Masukan';
    const SEND_TO_PIC_DH = 'Kirim ke PIC DH';
}
