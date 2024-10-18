<?php

namespace App\Domain\IAM\Enums;

use BenSampo\Enum\Enum;

class RoleList extends Enum
{
    const DIRECTOR = 'Direktur';
    const ADMINISTRATOR = 'Administrator';
    const TJSL_STAFF = 'Staff TJSL';
    const TJSL_COORDINATOR = 'Koordinator TJSL';
    const TJSL_FUNCTION_HEAD = 'Kepala Fungsi TJSL';
    const DAA_STAFF = 'Staff DAA';
    const DAA_DIVISION_HEAD = 'Kepala Divisi DAA';
    const DH_TEAM_LEADER = 'Team Leader DH';
    const DH_PIC = 'PIC DH';
    const DH_DIVISION_HEAD = 'Kepala Divisi DH';
    const DSP_DIVISION_HEAD = 'Kepala Divisi DSP';
    const DSP_DIRECTOR = 'Direktur DSP';
    const OPERATIONAL_DIRECTOR = 'Direktur Operasional';
    const OTHER_DIRECTOR = 'Direktur Lainnya';
    const MEMO_STAFF = 'Staff Memo';
    const SUPER_ADMIN = 'Super Admin';
}
