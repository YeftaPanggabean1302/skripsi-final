<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\Pks;
use App\Domain\Transaction\Services\PksService;
use Illuminate\Database\Eloquent\Model;

class PksCrudApplication
{
    public function __construct(
        private readonly PksService $pksService
    )
    {
    }

    /**
     * Fungsi ini untuk mendapatkan data berdasarkan ID
     *
     * @param int $id
     * @return Model|Pks
     */
    public function find(int $id): Model | Pks
    {
        return $this->pksService->findById($id);
    }
}
