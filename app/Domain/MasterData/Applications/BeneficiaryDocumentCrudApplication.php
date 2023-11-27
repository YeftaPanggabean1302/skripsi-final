<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\Common\Services\AttachmentService;
use App\Domain\MasterData\Enums\SupportDocumentModuleEnum;
use App\Domain\MasterData\Models\BeneficiaryDocument;
use App\Domain\MasterData\Services\BeneficiaryDocumentService;
use App\Domain\MasterData\Services\SupportDocumentService;
use App\Domain\Transaction\Services\DraftPksService;
use App\Domain\Transaction\Services\PksService;
use App\Domain\Transaction\Services\SpmService;
use App\Http\Requests\MasterData\BeneficiaryDocumentCreateRequest;
use App\Http\Requests\MasterData\BeneficiaryDocumentUpdateRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BeneficiaryDocumentCrudApplication
{
    public function __construct(
        private BeneficiaryDocumentService $beneficiaryDocumentService,
        private AttachmentService $attachmentService,
        private SupportDocumentService $supportDocumentService,
        private PksService $pksService,
        private DraftPksService $draftPksService,
        private SpmService $spmService,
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

            $beneficiaryDocument = $this->beneficiaryDocumentService->createWithAttachment(
                [
                    'beneficiary_id' => $id,
                    'support_document_id' => $supportDocument->id,
                ],
                ['upload_file' => $request->attachment]
            );

            // attach beneficiary document into pks/draft pks/spm
            if (!empty($request->get('pks_id'))) {
                $this->pksService->findById($request->get('pks_id'))->beneficiaryDocuments()->attach($beneficiaryDocument->id);
            } else if (!empty($request->get('draft_pks_id'))) {
                $this->draftPksService->findById($request->get('draft_pks_id'))->beneficiaryDocuments()->attach($beneficiaryDocument->id);
            } else if (!empty($request->get('spm_id'))) {
                $this->spmService->findById($request->get('spm_id'))->beneficiaryDocuments()->attach($beneficiaryDocument->id);
            }
        });
    }

    /**
     * Fungsi ini untuk memperbaharui data beneficiary document dan support document
     *
     * @param BeneficiaryDocumentUpdateRequest $request
     * @param integer $id
     * @param integer $document_id
     * @return void
     */
    public function updateDocument(BeneficiaryDocumentUpdateRequest $request, int $document_id): void
    {
        DB::transaction(function () use ($request, $document_id) {
            $this->supportDocumentService->updateByNameAndModule($document_id, $request->get('support_document'));
            $this->beneficiaryDocumentService->updateOnlyAttachment(
                $this->find($request->get('beneficiary_document_id')),
                ['upload_file' => $request->attachment]
            );
        });
    }

    public function detachDocument(Request $request): void
    {
        DB::transaction(function () use ($request) {
            $beneficiaryDocument = $this->find($request->get('beneficiary_document_id'));

            // detach beneficiary document into pks/draft pks/spm
            if ($request->has('pks_id')) {
                $this->pksService->findById($request->get('pks_id'))->beneficiaryDocuments()->detach($beneficiaryDocument->id);
            } else if ($request->has('draft_pks_id')) {
                $this->draftPksService->findById($request->get('draft_pks_id'))->beneficiaryDocuments()->detach($beneficiaryDocument->id);
            } else if ($request->has('spm_id')) {
                $this->spmService->findById($request->get('spm_id'))->beneficiaryDocuments()->detach($beneficiaryDocument->id);
            }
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
