<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Proposal\Models\Assessment;
use App\Shareds\BaseService;

class AssessmentService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachments',
        'proposal',
        'approvals',
        'activities',
    ];

    public function __construct(public readonly Assessment $assessment)
    {
        parent::__construct($assessment);
    }
}
