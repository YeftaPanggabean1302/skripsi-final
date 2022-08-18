<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\Proposal;
use App\Shareds\BaseService;

class ProposalService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = ['sector', 'location'];

    public function __construct(Proposal $proposal)
    {
        parent::__construct($proposal);
    }
}
