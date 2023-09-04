<?php

namespace App\Domain\MasterData\Enums;

use BenSampo\Enum\Enum;

class StakeholderTitleEnum extends Enum
{
    public const MR = 'Mr.';
    public const MS = 'Ms.';
    public const MRS = 'Mrs.';
    public const BAPAK = 'Bapak';
    public const IBU = 'Ibu';

    public static function additionalField(): array
    {
        return [
            [
                'id' => '1633577693-3xw3-z2i7-srj63lkpq',
                'label' => self::BAPAK,
                'value' => self::BAPAK,
                'min_val' => null,
                'max_val' => null,
                'alias' => null,
            ],
            [
                'id' => '1633577697-hy2d-owdy-ceouuvtgk',
                'label' => self::IBU,
                'value' => self::IBU,
                'min_val' => null,
                'max_val' => null,
                'alias' => null,
            ],
            [
                'id' => '1633577699-vjad-kldt-cic4wjjsm',
                'label' => self::MR,
                'value' => self::MR,
                'min_val' => null,
                'max_val' => null,
                'alias' => null,
            ],
            [
                'id' => '1633577700-hpmg-c0eo-tuzdj347d',
                'label' => self::MRS,
                'value' => self::MRS,
                'min_val' => null,
                'max_val' => null,
                'alias' => null,
            ],
            [
                'id' => '1633577700-cv87-4us6-n9g9hz0d7',
                'label' => self::MS,
                'value' => self::MS,
                'min_val' => null,
                'max_val' => null,
                'alias' => null,
            ]
        ];
    }

    public static function getIdFieldByValue(?string $value = null): string|null
    {
        $additionalField = self::additionalField();

        foreach ($additionalField as $field) {
            if ($field['value'] === $value) {
                return $field['id'];
            }
        }

        return null;
    }
}
