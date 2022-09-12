<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Stakeholder;
use App\Domain\MasterData\Services\StakeholderService;

class StakeholderCrudApplication
{
    public function __construct(private readonly StakeholderService $stakeholderService)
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
}
