<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Services\ProposalService;

class ProposalCrudApplication
{
    public function __construct(
        private readonly ProposalService $proposalService,
    ) {
    }

    /**
     * Create new data from attributes
     *
     * @param array $attributeValues
     * @return Proposal
     * @throws \Throwable
     */
    public function create(array $attributeValues): Proposal
    {
        return $this->proposalService->createWithLog($attributeValues);
    }

    /**
     * Get single data by ID
     *
     * @param int $id
     * @return Proposal
     */
    public function find(int $id): Proposal
    {
        return $this->proposalService->findById($id);
    }

    public function findByIdAndUserId(int $id, ?int $userId): Proposal
    {
        if (!$userId) {
            return $this->proposalService->findById($id);
        }

        return $this->proposalService->findByIdAndUserId($id, $userId);
    }


    /**
     * Update data from attributes
     *
     * @param int $id
     * @param array $attributeValues
     * @return void
     * @throws \Throwable
     */
    public function update(int $id, array $attributeValues): void
    {
        $proposal = $this->find($id);
        $this->proposalService->updateWithLog($proposal, $attributeValues);
    }

    /**
     * Update or create data from attributes
     *
     * @param int|null $id
     * @param array $attributeValues
     * @return Proposal
     */
    public function updateOrCreate(int|null $id, array $attributeValues): Proposal
    {
        if ($id && $proposal = $this->proposalService->findByIdWithoutError($id)) {
            return $this->proposalService->updateWithLog($proposal, $attributeValues, true);
        } else {
            return $this->proposalService->createWithLog($attributeValues, true);
        }
    }

    /**
     * Delete data by ID
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function delete(int $id): void
    {
        $this->proposalService->delete($id);
    }

    /**
     * Update input checkbox survey
     *
     * @param int $id
     * @return void
     */
    public function toggleSurvey(int $id): void
    {
        $proposal = $this->find($id);
        $this->proposalService->updateColumnNeedSurvey($proposal);
    }
}
