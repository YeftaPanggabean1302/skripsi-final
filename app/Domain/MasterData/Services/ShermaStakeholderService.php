<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\ShermaStakeholder;

class ShermaStakeholderService
{
    public function __construct(
        public readonly ShermaStakeholder $shermaStakeholder
    ) {
    }
}
