<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\ShermaGroupStakeholder;
use App\Domain\MasterData\Models\Stakeholder;
use App\Domain\MasterData\Services\ShermaStakeholderService;
use App\Domain\MasterData\Services\StakeholderService;
use App\Shareds\GenerateAdditionalField;
use Illuminate\Support\Facades\DB;

class StakeholderCrudApplication
{
    public function __construct(
        private readonly StakeholderService $stakeholderService,
        private readonly ShermaStakeholderService $shermaStakeholderService,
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
     * @return Stakeholder
     * @throws \Throwable
     */
    public function create(array $attributes): Stakeholder
    {
        return $this->stakeholderService->stakeholder->create($attributes);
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
        $stakeholder->update($attributes);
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
        $stakeholder = $this->find($id);
        $stakeholder->delete();
    }

    /**
     * Fungsi ini untuk mengintegrasi data stakeholders ke db sherma stakeholders
     *
     * @return void
     * @throws \Throwable
     */
    public function syncToSherma(): void
    {
        DB::transaction(function () {
            $stakeholders = $this->stakeholderService->findAll();
            $shermaGroupStakeholder = ShermaGroupStakeholder::onyTjsl()->first();
            foreach ($stakeholders->chunk(30) as $items) {
                foreach ($items as $item) {
                    $this->shermaStakeholderService->shermaStakeholder->firstOrCreate(
                        [
                            'id' => $item->sherma_stakeholder_id,
                        ],
                        [
                            'position' => $item->department,
                            'phone_number' => $item->mobile,
                            'email' => $item->email1,
                            'additional' => json_encode(
                                [
                                    (new GenerateAdditionalField())
                                        ->setId('1633578911-850u-9ans-rq18syqur')
                                        ->setLabel('PIC/CP')
                                        ->setTooltip('Silakan input nama Person In Charge atau Contact Person Stakeholder')
                                        ->setValue($item->name)
                                ]
                            ),
                            'name' => $item->proposer,
                            'scr_division' => $item->scr_division,
                        ]
                    )
                        ->shermaGroupStakeholders()
                        ->sync($shermaGroupStakeholder->id);
                }
            }
        });
    }
}
