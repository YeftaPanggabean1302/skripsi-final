<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Location;
use App\Domain\MasterData\Services\LocationService;
use App\Http\Requests\MasterData\LocationCreateRequest;
use App\Http\Requests\MasterData\LocationUpdateRequest;
use Illuminate\Database\Eloquent\Collection;

class LocationCrudApplication
{
    public function __construct(public LocationService $locationService)
    {
    }

    /**
     * Cari data lokasi berdasarkan ID
     *
     * @param integer $id
     * @return Location
     */
    public function find(int $id): Location
    {
        return $this->locationService->findById($id);
    }

    /**
     * Ambil semua data lokasi
     *
     * @return Collection
     */
    public function getAll(): Collection
    {
        return $this->locationService->findAll();
    }

    /**
     * Aksi simpan lokasi baru
     *
     * @param LocationCreateRequest $request
     * @return void
     */
    public function create(LocationCreateRequest $request): void
    {
        $location = new Location;
        $location->fill($request->validated());
        $this->locationService->create($location);
    }

    /**
     * Aksi perbaharui data lokasi berdasarkan ID
     *
     * @param integer $id
     * @param LocationUpdateRequest $request
     * @return void
     */
    public function update(int $id, LocationUpdateRequest $request): void
    {
        $location = $this->find($id);
        $location->fill($request->validated());
        $this->locationService->update($location);
    }

    /**
     * Aksi hapus data lokasi berdasarkan ID
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->locationService->delete($id);
    }
}
