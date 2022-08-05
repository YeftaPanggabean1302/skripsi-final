<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\Sector;
use App\Shareds\BaseService;

class SectorService extends BaseService
{
    public function __construct(Sector $sector)
    {
        parent::__construct($sector);
    }
}
