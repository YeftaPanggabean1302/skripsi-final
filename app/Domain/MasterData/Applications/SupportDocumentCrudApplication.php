<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\SupportDocument;
use App\Domain\MasterData\Services\SupportDocumentService;
use App\Http\Requests\MasterData\SupportDocumentCreateRequest;
use App\Http\Requests\MasterData\SupportDocumentUpdateRequest;
use Illuminate\Database\Eloquent\Collection;

class SupportDocumentCrudApplication
{
    public function __construct(public SupportDocumentService $supportDocumentService)
    {
    }

    /**
     * Cari data dokumen pendukung berdasarkan ID
     *
     * @param integer $id
     * @return SupportDocument
     */
    public function find(int $id): SupportDocument
    {
        return $this->supportDocumentService->findById($id);
    }

    /**
     * Ambil semua data 
     *
     * @return Collection
     */
    public function getAll(): Collection
    {
        return $this->supportDocumentService->findAll();
    }

    /**
     * Aksi simpan dokumen pendukung baru
     *
     * @param SupportDocumentCreateRequest $request
     * @return void
     */
    public function create(SupportDocumentCreateRequest $request): void
    {
        $SupportDocument = new SupportDocument;
        $SupportDocument->fill($request->validated());
        $this->supportDocumentService->create($SupportDocument);
    }

    /**
     * Aksi perbaharui data dokumen pendukung berdasarkan ID
     *
     * @param integer $id
     * @param SupportDocumentUpdateRequest $request
     * @return void
     */
    public function update(int $id, SupportDocumentUpdateRequest $request): void
    {
        $SupportDocument = $this->find($id);
        $SupportDocument->fill($request->validated());
        $this->supportDocumentService->update($SupportDocument);
    }

    /**
     * Aksi hapus data dokumen pendukung berdasarkan ID
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->supportDocumentService->delete($id);
    }
}
