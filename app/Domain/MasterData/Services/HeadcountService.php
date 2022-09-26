<?php

namespace App\Domain\MasterData\Services;

use App\Shareds\BaseService;
use App\Domain\MasterData\Models\Headcount;

class HeadcountService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */

    public function __construct(Headcount $headcount)
    {
        parent::__construct($headcount);
    }
}
