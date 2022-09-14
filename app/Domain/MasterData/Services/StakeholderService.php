<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\Stakeholder;
use App\Shareds\BaseService;

class StakeholderService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'shermaStakeholder'
    ];

    public function __construct(
        public readonly Stakeholder $stakeholder
    )
    {
        parent::__construct($this->stakeholder);
    }
}
