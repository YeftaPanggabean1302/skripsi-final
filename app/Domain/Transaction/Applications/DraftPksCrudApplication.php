<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\Pks;
use App\Domain\Transaction\Services\DraftPksService;
use Illuminate\Database\Eloquent\Model;

class DraftPksCrudApplication
{
    public function __construct(
        private readonly DraftPksService $draftPksService
    )
    {
    }

    /**
     * Fungsi ini untuk mendapatkan data berdasarkan ID
     *
     * @param int $id
     * @return Model|Pks
     */
    public function find(int $id): Model | Pks
    {
        return $this->draftPksService->findById($id);
    }

    /**
     * Fungsi ini untuk menyimpan data baru PKS
     *
     * @param array $attributes
     * @return Pks
     * @throws \Throwable
     */
    public function create(array $attributes): Pks
    {
        $attributes = collect($attributes);

        return $this->draftPksService->createWithAttachment(
            $attributes->except('upload_file', 'support_document_ids')->toArray(),
            $attributes->only('support_document_ids')->flatten()->values()->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    public function createOrUpdateAutosave(array $attributes): Pks {
        $attributes = collect($attributes);

        return $this->draftPksService->createOrUpdateWithAttachment(
            $attributes->except('upload_file', 'support_document_ids')->toArray(),
            $attributes->only('support_document_ids')->flatten()->values()->toArray(),
            $attributes->only('upload_file')->toArray(),
            $attributes->get('id'),
            true
        );
    }

    /**
     * Fungsi ini untuk memperbaharui data PKS
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(int $id, array $attributes): void
    {
        $attributes = collect($attributes);

        $this->draftPksService->updateWithAttachment(
            $id,
            $attributes->except('upload_file', 'support_document_ids')->toArray(),
            $attributes->only('support_document_ids')->flatten()->values()->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Fungsi aksi ini untuk menghapus data
     *
     * @param integer $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->draftPksService->delete($id);
    }
}
