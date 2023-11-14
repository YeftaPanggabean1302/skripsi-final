<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\Proposal;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use App\Domain\Proposal\Services\DistributionMemoService;
use App\Http\Requests\Proposal\DistributionMemoCreateRequest;
use App\Http\Requests\Proposal\DistributionMemoUpdateRequest;
use App\Http\Requests\Proposal\DistributionMemoApprovalRequest;
use App\Http\Requests\Proposal\DistributionMemoFinalUploadRequest;

class DistributionMemoCrudApplication
{
    public function __construct(
        private readonly DistributionMemoService $distributionMemoService,
        private readonly TemplateFormService $templateFormService,
    )
    {
    }

    /**
     * Create new data from attributes with condition skip approval
     *
     * @param DistributionMemoCreateRequest $request
     * @param bool $skipApproval
     * @return DistributionMemo
     */
    public function create(DistributionMemoCreateRequest $request, bool $skipApproval = false): DistributionMemo
    {
        $attributes = $request->only('memo_number', 'batch', 'year', 'description', 'status');
        $uploadFile = $request->only('upload_file');

        if ($skipApproval) {
            return $this->distributionMemoService->createWithSkipApproval($attributes, $uploadFile);
        }

        return $this->distributionMemoService->createWithAttachment($attributes, $uploadFile);
    }

    /**
     * This function will always be called after the creation of a new Proposal
     * Distribution Memo data
     *
     * @return void
     */
    public function updateTotalAndCommitment(int $id): void
    {
        $commitment = ProposalDistributionMemo::where('distribution_memo_id', $id)->sum('budget_realization');
        $total = ProposalDistributionMemo::select('id')
            ->where('distribution_memo_id', $id)
            ->count();

        $distributionMemo = $this->find($id);
        $distributionMemo->update([
            'total' => $total,
            'commitment' => $commitment
        ]);
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama Memo
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::DISTRIBUTION_MEMO);
        $attachment = $templateForm->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
    }

    /**
     * Get single data by ID
     *
     * @param int $id
     * @return \Illuminate\Database\Eloquent\Model
     */
    public function find(int $id): \Illuminate\Database\Eloquent\Model
    {
        return $this->distributionMemoService->findById($id);
    }

    /**
     * Get single approve data by ID
     *
     * @param int $id
     * @return \Illuminate\Database\Eloquent\Model | null
     */
    public function findApproval(int $id): \Illuminate\Database\Eloquent\Model | null
    {
        $memo = $this->distributionMemoService->findById($id);

        return $memo->approvals()->first();
    }

    /**
     * Update data from attributes
     *
     * @param int $id
     * @param array $attributeValues
     * @return void
     */
    public function update(int $id, DistributionMemoUpdateRequest $request): void
    {
        $this->distributionMemoService->updateWithAttachment(
            $this->find($id),
        [
            'memo_number' => $request->memo_number,
            'batch' => $request->batch,
            'year' => $request->year,
            'description' => $request->description,
            'status' => $request->status
        ],
        ['upload_file' => $request->upload_file]
        );
    }

    /**
     * Delete data from attributes
     *
     * @param int $id
     * @param array $attributeValues
     * @return void
     */
    public function delete(int $id): void
    {
        $selectedProposalIds = ProposalDistributionMemo::where('distribution_memo_id', $id)->pluck('proposal_id')->toArray();
        foreach ($selectedProposalIds as $item) {
            Proposal::where('id', $item)->update([
                'is_assigned_to_memo' => false
            ]);
        }
        $this->distributionMemoService->delete($id);
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param int $proposal_id
     * @return void
     */
    public function createNewApproval(int $id): void
    {
        $distributionMemo = $this->distributionMemoService->findById($id);
        $distributionMemo->approvals()->create([
            'state' => ApprovalState::PENDING,
            'created_by' => $distributionMemo->created_by,
        ]);
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di setujui
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function approved(int $id): void
    {
        $this->distributionMemoService->approved($id);
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini perlu revisi
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function feedback(int $id, DistributionMemoApprovalRequest $request): void
    {
        $this->distributionMemoService->feedback($id,
        [
            'notes' => $request->notes,
        ]);
    }

    /**
     * Fungsi ini untuk upload dokumen final memo penyaluran yang dipilih
     *
     * @param DistributionMemoFinalUploadRequest $request
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function finalUpload(DistributionMemoFinalUploadRequest $request, $id): void
    {
        $this->distributionMemoService->finalUpload($id,
        [
            'upload_file' => $request->upload_file,
        ]);
    }
}
