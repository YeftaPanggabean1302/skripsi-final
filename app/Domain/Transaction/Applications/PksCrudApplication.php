<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\Pks;
use App\Domain\Transaction\Services\PksService;
use Illuminate\Database\Eloquent\Model;

class PksCrudApplication
{
    public function __construct(
        private readonly PksService $pksService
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
        return $this->pksService->findById($id);
    }

    /**
     * Fungsi ini untuk menyimpan data baru PKS
     *
     * @param array $attributes
     * @return mixed
     * @throws \Throwable
     */
    public function create(array $attributes): mixed
    {
        $attributes = collect($attributes);

        return $this->pksService->createWithAttachment(
            $attributes->except('upload_file', 'support_document_ids')->toArray(),
            $attributes->only('support_document_ids')->flatten()->values()->toArray(),
            $attributes->only('upload_file')->toArray(),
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

        $this->pksService->updateWithAttachment(
            $id,
            $attributes->except('upload_file', 'support_document_ids')->toArray(),
            $attributes->only('support_document_ids')->flatten()->values()->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }
}
