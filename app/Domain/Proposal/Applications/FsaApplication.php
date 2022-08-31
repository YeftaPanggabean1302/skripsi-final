<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Models\Fsa;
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
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::FSA);
        $attachment = $templateForm->attachments->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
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
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Get data by ID
     *
     * @param int $id
     * @return Fsa
     */
    public function find(int $id): Fsa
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

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param int $proposal_id
     * @return void
     */
    public function createNewApproval(int $proposal_id): void
    {
        $fsa = $this->fsaService->findByProposalId($proposal_id);
        $fsa->approvals()->create([
            'state' => ApprovalState::PENDING,
            'created_by' => $fsa->created_by,
        ]);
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
        $this->fsaService->approved($id);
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
        $this->fsaService->rejected($id, $attributes);
    }
}
