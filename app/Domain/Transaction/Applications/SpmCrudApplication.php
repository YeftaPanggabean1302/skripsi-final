<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\Spm;
use Illuminate\Database\Eloquent\Model;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\Transaction\Services\SpmService;
use App\Domain\Transaction\Enums\SpmBudgetThreshold;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Models\Bast;
use App\Http\Requests\Transaction\Spm\SpmCreateRequest;
use App\Http\Requests\Transaction\Spm\SpmUpdateRequest;
use App\Http\Requests\Transaction\Spm\SpmApprovalRequest;
use App\Http\Requests\Transaction\Spm\SpmCreateAutosaveRequest;
use App\Http\Requests\Transaction\Spm\SpmFinalUploadRequest;

class SpmCrudApplication
{
    public function __construct(
        private readonly TemplateFormService $templateFormService,
        private readonly SpmService $spmService,
    ) {
    }

    /**
     * Get single data by ID`
     *
     * @param int $id
     * @return \Illuminate\Database\Eloquent\Model
     */
    public function find(int $id): \Illuminate\Database\Eloquent\Model
    {
        return $this->spmService->findById($id);
    }

    /**
     * Create new data from attributes
     *
     * @return void
     */
    public function create(SpmCreateRequest $request): void
    {
        $spmType = 1;

        if ($request['payment_amount'] > SpmBudgetThreshold::TWO_HUNDRED_MILLION) {
            $spmType = $this->spmService->determineSpmType($request['payment_amount']);
        }

        $this->spmService->createWithAttachment(
            [
                'spm_number' => $request->spm_number,
                'spm_type' => $spmType,
                'beneficiary_name' => $request->beneficiary_name,
                'payment_amount' => $request->payment_amount,
                'payment_type' => $request->payment_type,
                'status' => $request->status,
                'proposal_id' => $request->proposal_id,
                'beneficiary_document_ids' => $request->beneficiary_document_ids,
            ],
            [
                'upload_file' => $request->attachment
            ],
        );
    }

    public function createOrUpdateAutosave(SpmCreateAutosaveRequest $request): Spm
    {
        $spmType = null;
        if ($request['payment_amount'] > SpmBudgetThreshold::TWO_HUNDRED_MILLION) {
            $spmType = $this->spmService->determineSpmType($request['payment_amount']);
        }

        return $this->spmService->createOrUpdateAutosaveWithAttachment(
            [
                'spm_number' => $request->spm_number,
                'spm_type' => $spmType,
                'beneficiary_name' => $request->beneficiary_name,
                'payment_amount' => $request->payment_amount,
                'payment_type' => $request->payment_type,
                'status' => $request->status,
                'proposal_id' => $request->proposal_id,
                'beneficiary_document_ids' => $request->beneficiary_document_ids,
            ],
            [
                'upload_file' => $request->attachment
            ],
            $request->get('id')
        );
    }

    /**
     * Update data from attributes
     *
     * @param int $id
     * @param array $attributeValues
     * @return void
     */
    public function update(int $id, SpmUpdateRequest $request): void
    {
        $spmType = 1;

        if ($request['payment_amount'] > SpmBudgetThreshold::TWO_HUNDRED_MILLION) {
            $spmType = $this->spmService->determineSpmType($request['payment_amount']);
        }

        $this->spmService->updateWithAttachment(
            $this->find($id),
            [
                'spm_number' => $request->spm_number,
                'spm_type' => $spmType,
                'payment_type' => $request->payment_type,
                'status' => $request->status,
                'proposal_id' => $request->proposal_id,
                'beneficiary_document_ids' => $request->beneficiary_document_ids,
            ],
            [
                'upload_file' => $request->attachment
            ],
            $request->status
        );
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di setujui
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function approved(SpmApprovalRequest $request, int $id): void
    {
        $spm = $this->find($id);
        $this->spmService->approved($spm, $request);
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini perlu revisi
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function feedback(SpmApprovalRequest $request, int $id): void
    {
        $this->spmService->feedback(
            $this->find($id),
            ['notes' => $request->notes],
            $request['role_id'],
            $request['user_id']
        );
    }

    /**
     * Fungsi ini untuk upload dokumen final memo penyaluran yang dipilih
     *
     * @param SpmFinalUploadRequest $request
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function finalUpload(SpmFinalUploadRequest $request, $id): void
    {
        $this->spmService->finalUpload(
            $id,
            [
                'upload_file' => $request->attachment,
            ]
        );
    }

    /**
     * Delete data by ID
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function delete(int $id, int $proposalId = null): void
    {
        if($proposalId) {
            updateProposalSelectability(
                ['is_proposal_selectable' => true],
                Bast::class,
                $proposalId
            );
        }

        $this->spmService->delete($id);
    }

    /**
     * Fungsi ini untuk mengambil id & name proposal yang sudah mencapai tahap SPM
     *
     * @return array
     */
    public function getFinalProposals(int $id = null): array
    {
        return $this->spmService->getFinalProposals($id);
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama Spm
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::SPM_PUM);
        $attachment = $templateForm->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
    }

    /**
     * Fungsi ini untuk mengirim data user yang memiliki role direktur
     *
     * @return Model|null
     * @throws \Throwable
     */
    public function getCurrentPhase(Spm $spm): Model|null
    {
        return $spm->phases()->where('status', PhaseStatus::PENDING)->first();
    }
}
