<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\Beneficiary;
use App\Shareds\BaseService;

class BeneficiaryService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = ['beneficiaryDocuments'];

    public function __construct(Beneficiary $beneficiary)
    {
        parent::__construct($beneficiary);
    }
}
