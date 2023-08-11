<?php

namespace App\Domain\MasterData\Enums;

use BenSampo\Enum\Enum;

class ShermaStakeholderIdEnum extends Enum
{
    const TITLE = '1629714540-qpfy-ubfw-u8ijv0w6c';

    const INSTITUSI = '1629714552-2fo2-an0a-px6btracp';

    const DIREKTORAT = '1633578841-bsyr-hext-33fmc1pd7';

    const ALAMAT = '1633578855-94zq-dnb6-sevcjkk6k';

    const PIC_CP = '1633578911-850u-9ans-rq18syqur';

    public static function getIdFromLabel(string $label): string|null
    {
        switch ($label) {
            case 'Title':
                return self::TITLE;

            case 'Institusi':
                return self::INSTITUSI;

            case 'Direktorat':
                return self::DIREKTORAT;

            case 'Alamat':
                return self::ALAMAT;

            case 'PIC/CP':
                return self::PIC_CP;

            default:
                return null;
        }
    }
}
