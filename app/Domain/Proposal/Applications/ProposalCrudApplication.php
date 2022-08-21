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
}
