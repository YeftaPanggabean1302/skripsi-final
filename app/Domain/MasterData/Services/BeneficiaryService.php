<?php

namespace App\Domain\MasterData\Services;

use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Collection;
use App\Domain\MasterData\Models\Beneficiary;
use App\Domain\MasterData\Models\BeneficiaryDocument;

class BeneficiaryService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = ['beneficiaryDocument'];

    public function __construct(Beneficiary $beneficiary)
    {
        parent::__construct($beneficiary);
    }

    /**
     * Fungsi ini untuk mengambil data beneficiary document berdasarkan id beneficiary
     *
     * @return Collection
     */
    public function getDocuments(int $id): Collection
    {   
        return BeneficiaryDocument::where('beneficiary_id', $id)->get();
    }
}
