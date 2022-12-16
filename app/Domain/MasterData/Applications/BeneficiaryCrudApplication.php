<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Beneficiary;
use App\Domain\MasterData\Services\BeneficiaryService;
use App\Http\Requests\MasterData\BeneficiaryCreateRequest;
use App\Http\Requests\MasterData\BeneficiaryUpdateRequest;
use Illuminate\Database\Eloquent\Collection;

class BeneficiaryCrudApplication
{
    public function __construct(public BeneficiaryService $beneficiaryService)
    {
    }

    /**
     * Cari data penerima bantuan berdasarkan ID
     *
     * @param integer $id
     * @return Beneficiary
     */
    public function find(int $id): Beneficiary
    {
        return $this->beneficiaryService->findById($id);
    }

    /**
     * Ambil semua data penerima bantuan
     *
     * @return Collection
     */
    public function getAll(): Collection
    {
        return $this->beneficiaryService->findAll();
    }

    /**
     * Aksi simpan penerima bantuan baru
     *
     * @param BeneficiaryCreateRequest $request
     * @return void
     */
    public function create(BeneficiaryCreateRequest $request): void
    {
        $beneficiary = new Beneficiary;
        $beneficiary->fill($request->validated());
        $this->beneficiaryService->create($beneficiary);
    }

    /**
     * Aksi perbaharui data penerima bantuan berdasarkan ID
     *
     * @param integer $id
     * @param BeneficiaryUpdateRequest $request
     * @return void
     */
    public function update(int $id, BeneficiaryUpdateRequest $request): void
    {
        $beneficiary = $this->find($id);
        $beneficiary->fill($request->validated());
        $this->beneficiaryService->update($beneficiary);
    }

    /**
     * Aksi hapus data penerima bantuan berdasarkan ID
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->beneficiaryService->delete($id);
    }
}
