<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\Location;
use App\Shareds\BaseService;

class LocationService extends BaseService
{
    public function __construct(Location $location)
    {
        parent::__construct($location);
    }
}
