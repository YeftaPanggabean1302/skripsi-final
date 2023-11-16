<?php

namespace App\Domain\MasterData\Enums;

use BenSampo\Enum\Enum;

class SupportDocumentTypeEnum extends Enum
{
    const PDF = 'PDF';
    const XLS = 'XLS';
    const JPG_JPEG = 'JPG/JPEG';
    const DOCX = 'DOCX';
    const XLSX = 'XLSX';
    const DOC = 'DOC';
    const PNG = 'PNG';
}
