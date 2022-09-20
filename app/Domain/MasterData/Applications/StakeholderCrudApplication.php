<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\ShermaStakeholder;
use App\Domain\MasterData\Models\Stakeholder;
use App\Domain\MasterData\Services\ShermaStakeholderService;
use App\Domain\MasterData\Services\StakeholderService;
use Illuminate\Support\Facades\DB;

class StakeholderCrudApplication
{
    public function __construct(
        private readonly StakeholderService $stakeholderService,
        private readonly ShermaStakeholderService $shermaStakeholderService,
    )
    {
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
     * @return void
     * @throws \Throwable
     */
    public function create(array $attributes): void
    {
        $stakeholder = new Stakeholder();
        $stakeholder->fill($attributes);
        $this->stakeholderService->create($stakeholder);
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
        $stakeholder->fill($attributes);
        $this->stakeholderService->update($stakeholder);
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
        DB::transaction(function () use ($id) {
            $stakeholder = $this->find($id);
            $stakeholder->shermaStakeholder()->delete();

            $this->stakeholderService->delete($id);
        });
    }

    /**
     * Fungsi ini untuk mengintegrasi data stakeholders ke db sherma stakeholders
     *
     * @return void
     * @throws \Throwable
     */
    public function syncToSherma(): void
    {
        $stakeholders = $this->stakeholderService->findAll();
        foreach ($stakeholders->chunk(30) as $items) {
            foreach ($items as $item) {
                if (!$item->shermaStakeholder) {
                    $shermaStakeholder = new ShermaStakeholder();
                    $shermaStakeholder->fill([
                        'id' => $item->sherma_stakeholder_id,
                        'position' => $item->department,
                        'phone_number' => $item->phone1,
                        'email' => $item->email1,
                        'additional' => json_encode([]),
                        'name' => $item->proposer,
                        'scr_division' => $item->scr_division,
                    ]);
                    $this->shermaStakeholderService->create($shermaStakeholder);
                }
            }
        }
    }
}
