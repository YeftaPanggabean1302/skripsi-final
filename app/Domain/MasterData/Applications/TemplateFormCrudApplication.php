<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Services\TemplateFormService;

class TemplateFormCrudApplication
{
    public function __construct(public TemplateFormService $templateFormService)
    {
    }

    public function show(int $id)
    {
        return $this->templateFormService->findById($id);
    }
}
