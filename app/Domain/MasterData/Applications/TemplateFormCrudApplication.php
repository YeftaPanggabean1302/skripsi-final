<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\Common\Services\AttachmentService;
use App\Domain\MasterData\Models\TemplateForm;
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

    /**
     * Fungsi ini untuk menambah template form baru berdasarkan attr yang di dikirim
     *
     * @param TemplateFormCreateRequest $request
     * @return void
     */
    public function create(TemplateFormCreateRequest $request): void
    {
        $this->templateFormService->createWithAttachment(
            [
                'name' => $request->name,
                'is_active' => $request->isActive,
            ],
            ['upload_file' => $request->attachment]
        );
    }

    /**
     * Fungsi ini untuk memperbaharui data template form
     *
     * @param TemplateFormUpdateRequest $request
     * @param integer $id
     * @return void
     */
    public function update(TemplateFormUpdateRequest $request, int $id): void
    {
        $this->templateFormService->updateWithAttachment(
            $this->find($id),
            ['is_active' => $request->isActive],
            ['upload_file' => $request->attachment]
        );
    }

    /**
     * Fungsi ini untuk mendapatkan data template form
     *
     * @param integer $id
     * @return TemplateForm
     */
    public function find(int $id): TemplateForm
    {
        return $this->templateFormService->findById($id);
    }

    /**
     * Fungsi ini untuk mendapatkan data template form terbaru
     *
     * @param integer $id
     * @return string
     */
    public function findLatest(string $name): string
    {
        $item = $this->templateFormService->findByName($name)->attachments()->latest()->value('upload_file');
        $item = "commons/attachment/show/".$item;
        return $item;
    }

    /**
     * Aksi hapus data berdasarkan ID
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->templateFormService->delete($id);
    }
}
