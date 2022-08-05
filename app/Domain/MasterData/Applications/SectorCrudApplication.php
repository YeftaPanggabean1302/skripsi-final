<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Domain\MasterData\Services\SectorService;
use App\Http\Requests\MasterData\SectorCreateRequest;
use App\Http\Requests\MasterData\SectorUpdateRequest;
use Illuminate\Database\Eloquent\Collection;

class SectorCrudApplication
{
    public function __construct(public SectorService $sectorService)
    {
    }

    /**
     * Dapatkan data sector berdasarkan ID
     *
     * @param integer $id
     * @return Sector
     */
    public function find(int $id): Sector
    {
        return $this->sectorService->findById($id);
    }

    /**
     * Dapatkan semua data sektor
     *
     * @return Collection
     */
    public function getAll(): Collection
    {
        return $this->sectorService->findAll();
    }

    /**
     * Aksi simpan data baru
     *
     * @param SectorCreateRequest $request
     * @return void
     */
    public function create(SectorCreateRequest $request): void
    {
        $sector = new Sector;
        $sector->fill($request->validated());
        $this->sectorService->create($sector);
    }

    /**
     * Aksi perbaharui data berdasarkan ID
     *
     * @param integer $id
     * @param SectorUpdateRequest $request
     * @return void
     */
    public function update(int $id, SectorUpdateRequest $request): void
    {
        $sector = $this->find($id);
        $sector->fill($request->validated());
        $this->sectorService->update($sector);
    }

    /**
     * Aksi hapus data berdasarkan ID
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->sectorService->delete($id);
    }
}
