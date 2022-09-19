<?php

namespace App\Domain\Transaction\Services;

use App\Domain\Transaction\Models\Pks;
use App\Shareds\BaseService;

class PksService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'proposal',
        'beneficiary',
        'beneficiaryDocuments',
        'attachmentSheet',
        'attachmentFinal',
    ];

    public function __construct(Pks $pks)
    {
        parent::__construct($pks);
    }
}
