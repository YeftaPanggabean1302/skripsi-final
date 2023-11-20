<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Services\FsaService;
use Illuminate\Database\Eloquent\Model;

class FsaApplication
{
    public function __construct(
        private readonly TemplateFormService $templateFormService,
        private readonly FsaService $fsaService,
    ) {
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama FSA
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::FSA);
        $attachment = $templateForm->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1 ? url("/commons/attachment/show/{$split[0]}/{$split[1]}") : null;
    }

    /**
     * Create new data from request
     *
     * @param array $attributes
     * @return Fsa
     * @throws \Throwable
     */
    public function create(array $attributes): Fsa
    {
        $attributes = collect($attributes);

        return $this->fsaService->createSkipApproval(
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Get data by ID
     *
     * @param int $id
     * @return Model|Fsa
     */
    public function find(int $id): Model|Fsa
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
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }
}
