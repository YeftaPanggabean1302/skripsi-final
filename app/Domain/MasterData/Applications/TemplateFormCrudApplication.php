<?php

namespace App\domain\MasterData\Applications;

use App\Domain\MasterData\Services\TemplateFormService;

class TemplateFormCrudApplication
{
    public function __construct(public TemplateFormService $templateFormService)
    {
    }
}
