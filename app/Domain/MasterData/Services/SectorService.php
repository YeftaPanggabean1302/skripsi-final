<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\Sector;
use App\Shareds\BaseService;

class SectorService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = ['createdBy', 'updatedBy', 'deletedBy'];

    public function __construct(Sector $sector)
    {
        parent::__construct($sector);
    }
}
