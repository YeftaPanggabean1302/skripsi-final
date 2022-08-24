<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Services\ProposalService;

class ProposalCrudApplication
{
    public function __construct(
        private readonly ProposalService $proposalService,
    )
    {
    }

    /**
     * Create new data from attributes
     *
     * @param array $attributeValues
     * @return void
     */
    public function create(array $attributeValues): void
    {
        $proposal = new Proposal();
        $proposal->fill(...$attributeValues);
        $this->proposalService->create($proposal);
    }

    /**
     * Get single data by ID
     *
     * @param int $id
     * @return \Illuminate\Database\Eloquent\Model
     */
    public function find(int $id): \Illuminate\Database\Eloquent\Model
    {
        return $this->proposalService->findById($id);
    }

    /**
     * Update data from attributes
     *
     * @param int $id
     * @param array $attributeValues
     * @return void
     */
    public function update(int $id, array $attributeValues): void
    {
        $proposal = $this->find($id);
        $proposal->fill(...$attributeValues);
        $this->proposalService->update($proposal);
    }

    /**
     * Delete data by ID
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->proposalService->delete($id);
    }
}
