<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Services\FsaService;

class FsaApplication
{
    public function __construct(
        private readonly TemplateFormService $templateFormService,
        private readonly FsaService $fsaService,
    )
    {
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama FSA
     *
     * @return string
     */
    public function getPathTemplateForm(): string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::FSA);
        $attachment = $templateForm->attachments->first();

        return $attachment->upload_file;
    }

    /**
     * Create new data from request
     *
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function create(array $attributes): void
    {
        $attributes = collect($attributes);

        $this->fsaService->createWithAttachment(
            $attributes->except('file_fsa')->toArray(),
            $attributes->only('file_fsa')->toArray(),
        );
    }

    /**
     * Get data by ID
     *
     * @param int $id
     * @return \App\Domain\Proposal\Models\Fsa
     */
    public function find(int $id): \App\Domain\Proposal\Models\Fsa
    {
        return $this->fsaService->findById($id);
    }

    /**
     * Update data from request
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(int $id, array $attributes): void
    {
        $attributes = collect($attributes);

        $this->fsaService->updateWithAttachment(
            $this->find($id),
            $attributes->except('file_fsa')->toArray(),
            $attributes->only('file_fsa')->toArray(),
        );
    }
}
