<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Proposal\Models\Proposal;
use App\Shareds\BaseService;

class ProposalService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'sector',
        'location',
        'fsa',
        'survey',
        'activities',
        'beneficiary',
        'stakeholder',
        'pks',
        'fpkk',
        'bast',
        'spm'
    ];

    public function __construct(Proposal $proposal)
    {
        parent::__construct($proposal);
    }
}
