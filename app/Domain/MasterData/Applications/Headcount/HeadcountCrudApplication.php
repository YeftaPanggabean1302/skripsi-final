<?php

namespace App\Domain\MasterData\Applications\Headcount;

use App\Domain\MasterData\Models\Headcount;
use Illuminate\Database\Eloquent\Collection;
use App\Domain\MasterData\Services\HeadcountService;
use App\Http\Requests\MasterData\Headcount\HeadcountCreateRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountUpdateRequest;

class HeadcountCrudApplication
{
    public function __construct(
        private readonly HeadcountService $headcountService)
    {
    }

    /**
     * Cari data dokumen pendukung berdasarkan ID
     *
     * @param integer $id
     * @return Headcount
     */
    public function find(int $id): Headcount
    {
        return $this->headcountService->findById($id);
    }

    /**
     * Ambil semua data 
     *
     * @return Collection
     */
    public function getAll(): Collection
    {
        return $this->headcountService->findAll();
    }

    /**
     * Aksi simpan dokumen pendukung baru
     *
     * @param HeadcountCreateRequest $request
     * @return void
     */
    public function create(HeadcountCreateRequest $request): void
    {
        $headcount = new Headcount;
        $headcount->fill($request->validated());
        $this->headcountService->create($headcount);
    }

    /**
     * Aksi perbaharui data dokumen pendukung berdasarkan ID
     *
     * @param integer $id
     * @param HeadcountUpdateRequest $request
     * @return void
     */
    public function update(int $id, HeadcountUpdateRequest $request): void
    {
        $headcount = $this->find($id);
        $headcount->fill($request->validated());
        $this->headcountService->update($headcount);
    }

    /**
     * Aksi hapus data dokumen pendukung berdasarkan ID
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->headcountService->delete($id);
    }
}
