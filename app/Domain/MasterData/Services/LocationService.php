<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\Location;
use App\Shareds\BaseService;

class LocationService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = ['createdBy', 'updatedBy', 'deletedBy'];

    public function __construct(Location $location)
    {
        parent::__construct($location);
    }
}
