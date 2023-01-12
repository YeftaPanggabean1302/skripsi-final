<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Stakeholder;
use App\Domain\MasterData\Services\StakeholderService;

class StakeholderCrudApplication
{
    public function __construct(
        private readonly StakeholderService $stakeholderService,
    ) {
    }

    /**
     * Get single data by ID
     *
     * @param int $id
     * @return Stakeholder
     */
    public function find(int $id): Stakeholder
    {
        return $this->stakeholderService->findById($id);
    }

    /**
     * Fungsi ini untuk membuat data baru stakeholder
     *
     * @param array $attributes
     * @return \Illuminate\Database\Eloquent\Model
     * @throws \Throwable
     */
    public function create(array $attributes): \Illuminate\Database\Eloquent\Model
    {
        return $this->stakeholderService->createWithSync($attributes);
    }

    /**
     * Fungsi ini untuk memperbaharui data berdasarkan ID
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(int $id, array $attributes): void
    {
        $stakeholder = $this->find($id);
        $this->stakeholderService->updateWithSync($stakeholder, $attributes, true);
    }

    /**
     * Fungsi ini untuk menghapus data berdasarkan ID
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function delete(int $id): void
    {
        //TODO: untuk sementara aksi hapus hanya untuk lokal stakeholder, butuh konfirmasi/persetujuan dengan client untuk sync aksi hapus ke sherma
        $this->find($id)->delete();
    }

    /**
     * Fungsi ini untuk mengintegrasi data stakeholders ke db sherma stakeholders
     *
     * @return void
     * @throws \Throwable
     */
    public function syncAll(): void
    {
        $this->stakeholderService->syncToSherma();
    }
}
