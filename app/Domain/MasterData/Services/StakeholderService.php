<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\Stakeholder;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Model;

class StakeholderService extends BaseService
{
    public function __construct(
        public readonly Stakeholder $stakeholder
    )
    {
        parent::__construct($this->stakeholder);
    }
}
