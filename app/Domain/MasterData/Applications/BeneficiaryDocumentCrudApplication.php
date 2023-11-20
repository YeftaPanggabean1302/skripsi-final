<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\Common\Services\AttachmentService;
use App\Domain\MasterData\Enums\SupportDocumentModuleEnum;
use App\Domain\MasterData\Models\BeneficiaryDocument;
use App\Domain\MasterData\Services\BeneficiaryDocumentService;
use App\Domain\MasterData\Services\SupportDocumentService;
use App\Http\Requests\MasterData\BeneficiaryDocumentCreateRequest;
use App\Http\Requests\MasterData\BeneficiaryDocumentUpdateRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class BeneficiaryDocumentCrudApplication
{
    public function __construct(
        private BeneficiaryDocumentService $beneficiaryDocumentService,
        private AttachmentService $attachmentService,
        private SupportDocumentService $supportDocumentService,
    )
    {
    }

    /**
     * Fungsi ini untuk menambah template form baru berdasarkan attr yang di dikirim
     *
     * @param BeneficiaryDocumentCreateRequest $request
     * @return void
     */
    public function create(BeneficiaryDocumentCreateRequest $request, int $id): void
    {
        $draftPKSId = $request->get('draft_pks_id');
        $pksId = $request->get('pks_id');
        $spmId = $request->get('spm_id');

        $module = null;
        if ($draftPKSId || $pksId) {
            $module = SupportDocumentModuleEnum::PKS;
        } else if ($spmId) {
            $module = SupportDocumentModuleEnum::SPM;
        } 

        DB::transaction(function () use ($request, $module, $id) {
            $supportDocument = $this->supportDocumentService->firstOrCreateByNameAndModule($request->get('support_document'), $module);
            $this->beneficiaryDocumentService->createWithAttachment(
                [
                    'beneficiary_id' => $id,
                    'support_document_id' => $supportDocument->id,
                ],
                ['upload_file' => $request->attachment]
            );
        });
    }

    /**
     * Fungsi ini untuk memperbaharui data template form
     *
     * @param BeneficiaryDocumentUpdateRequest $request
     * @param integer $id
     * @return void
     */
    public function update(BeneficiaryDocumentUpdateRequest $request, int $id): void
    {
        $this->beneficiaryDocumentService->updateWithAttachment(
            $this->find($id),
            ['support_document_id' => $request->support_document_id],
            ['upload_file' => $request->attachment]
        );
    }

    /**
     * Fungsi ini untuk mendapatkan data template form
     *
     * @param integer $id
     * @return BeneficiaryDocument
     */
    public function find(int $id): BeneficiaryDocument
    {
        return $this->beneficiaryDocumentService->findById($id);
    }

    /**
     * Aksi hapus data berdasarkan ID
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->beneficiaryDocumentService->delete($id);
    }
}
