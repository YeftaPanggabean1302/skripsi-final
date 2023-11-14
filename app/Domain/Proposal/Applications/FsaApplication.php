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
     * Create new data from request with condition skip approval true or false
     *
     * @param array $attributes
     * @param bool $skipApproval
     * @return Fsa
     * @throws \Throwable
     */
    public function create(array $attributes, bool $skipApproval = false): Fsa
    {
        $attributes = collect($attributes);

        if ($skipApproval) {
            return $this->fsaService->createSkipApproval(
                $attributes->except('upload_file')->toArray(),
                $attributes->only('upload_file')->toArray(),
            );
        }

        return $this->fsaService->createWithAttachment(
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
        $this->find($id);

        $attributes = collect($attributes);

        $this->fsaService->updateWithAttachment(
            $this->find($id),
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di setujui
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function approved(int $id): void
    {
        $fsa = $this->find($id);

        $this->fsaService->approved($fsa);
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di tolak
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function rejected(int $id, array $attributes): void
    {
        $fsa = $this->find($id);

        $this->fsaService->rejected($fsa, $attributes);
    }

    /**
     * Fungsi ini untuk menjalankan update final upload
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function finalUpload(int $id, array $attributes): void
    {
        $fsa = $this->find($id);

        $this->fsaService->finalUpload($fsa, collect($attributes)->only('upload_file')->toArray());
    }
}
