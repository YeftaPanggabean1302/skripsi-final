<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\Common\Services\AttachmentService;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Http\Requests\MasterData\TemplateFormCreateRequest;
use App\Http\Requests\MasterData\TemplateFormUpdateRequest;

class TemplateFormCrudApplication
{
    public function __construct(
        private TemplateFormService $templateFormService,
        private AttachmentService $attachmentService,
    )
    {
    }

    public function create(TemplateFormCreateRequest $request): void
    {
        $this->templateFormService->createWithAttachment(
            [
                'name' => $request->name,
                'is_active' => $request->isActive,
            ],
            ['files' => $request->attachment]
        );
    }

    public function update(TemplateFormUpdateRequest $request, int $id): void
    {
        $templateForm = $this->find($id);
        $this->templateFormService->updateWithAttachment(
            $templateForm,
            ['is_active' => $request->isActive],
            ['files' => $this->attachmentService->mergeFiles($templateForm, $request->attachment)]
        );
    }

    public function find(int $id)
    {
        return $this->templateFormService->findById($id);
    }
}
