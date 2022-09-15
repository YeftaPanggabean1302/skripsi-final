<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\ShermaStakeholder;
use App\Shareds\BaseService;

class ShermaStakeholderService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'stakeholder'
    ];

    public function __construct(
        public readonly ShermaStakeholder $shermaStakeholder
    )
    {
        parent::__construct($this->shermaStakeholder);
    }
}
