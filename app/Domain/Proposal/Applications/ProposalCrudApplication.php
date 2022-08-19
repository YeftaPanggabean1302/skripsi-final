<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Services\ProposalService;

class ProposalCrudApplication
{
    public function __construct(
        private ProposalService $proposalService,
    )
    {
    }

    public function create(array $attributeValues): void
    {
        $proposal = new Proposal();
        $proposal->fill(...$attributeValues);
        $this->proposalService->create($proposal);

        // TODO: ada schema jika tipe nya TJSL atau SMI Berbagi
        // ...
    }
}
