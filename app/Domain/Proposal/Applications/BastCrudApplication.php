<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\Bast;
use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Services\BastService;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
use App\Domain\Transaction\Enums\PksStatusEnum;
use App\Domain\Transaction\Models\Pks;
use App\Http\Requests\Proposal\Bast\BastCreateRequest;
use App\Http\Requests\Proposal\Bast\BastUpdateRequest;
use App\Http\Requests\Proposal\Bast\BastApprovalRequest;
use App\Http\Requests\Proposal\Bast\BastCreateAutosaveRequest;
use App\Http\Requests\Proposal\Bast\BastFinalUploadRequest;

class BastCrudApplication
{
    public function __construct(
        private readonly BastService $bastService,
        private readonly TemplateFormService $templateFormService
    ) {
    }

    /**
     * Create data from attributes with skip approval
     *
     * @param BastCreateRequest $request
     * @param boolean $skipApproval
     * @return Bast
     */
    public function create(BastCreateRequest $request, bool $skipApproval = false): Bast
    {
        $attributes = $request->only('bast_number', 'company_name', 'secondary_party', 'status', 'proposal_id');
        $attachments = [
            'upload_file' => $request->attachment,
            'rab' => $request->rab,
            'receipt' => $request->receipt,
            'account' => $request->accountBook,
            'invoice' => $request->invoice,
        ];

        if ($skipApproval) {
            return $this->bastService->createWithSkipApproval($attributes, $attachments);
        }

        return $this->bastService->createWithAttachment(
            $attributes,
            ['upload_file' => $request->attachment]
        );
    }

    public function createOrUpdateAutosave(BastCreateAutosaveRequest $request, bool $skipApproval = false): Bast
    {
        $attributes = $request->only('bast_number', 'company_name', 'secondary_party', 'status', 'proposal_id');
        $attachments = [
            'upload_file' => $request->attachment,
            'rab' => $request->rab,
            'receipt' => $request->receipt,
            'account' => $request->accountBook,
            'invoice' => $request->invoice,
        ];

        $id = $request->id;

        if (!empty($id)) {
            if ($skipApproval) {
                $this->bastService->updateWithSkipApproval(
                    $this->find($id),
                    $attributes,
                    $attachments,
                    true
                );
            } else {
                $this->bastService->updateWithAttachment(
                    $this->find($id),
                    $attributes,
                    ['upload_file' => $request->attachment],
                    $request->status
                );
            }


            return $this->find($request->id);
        }

        if ($skipApproval) {
            return $this->bastService->createWithSkipApproval($attributes, $attachments);
        }

        return $this->bastService->createWithAttachment(
            $attributes,
            ['upload_file' => $request->attachment]
        );
    }

    /**
     * Get single data by ID
     *
     * @param int $id
     * @return \Illuminate\Database\Eloquent\Model
     */
    public function find(int $id): \Illuminate\Database\Eloquent\Model
    {
        return $this->bastService->findById($id);
    }

    /**
     * Update data from attributes
     *
     * @param int $id
     * @param array $attributeValues
     * @return void
     */
    public function update(int $id, BastUpdateRequest $request, bool $skipApproval = false): void
    {
        $attributes = $request->only('bast_number', 'company_name', 'secondary_party', 'status', 'proposal_id');
        $attachments = [
            'upload_file' => $request->attachment,
            'rab' => $request->rab,
            'receipt' => $request->receipt,
            'account' => $request->accountBook,
            'invoice' => $request->invoice,
        ];

        if ($skipApproval) {
            $this->bastService->updateWithSkipApproval(
                $this->find($id),
                $attributes,
                $attachments
            );
        }

        $this->bastService->updateWithAttachment(
            $this->find($id),
            $attributes,
            ['upload_file' => $request->attachment],
            $request->status
        );
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param int $id
     * @return void
     */
    public function createNewApproval(int $id): void
    {
        $bast = $this->bastService->findById($id);
        $bast->approvals()->create([
            'state' => ApprovalState::PENDING,
            'created_by' => $bast->created_by,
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
        $this->bastService->approved($id);
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini perlu revisi
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function feedback(BastApprovalRequest $request, int $id): void
    {
        $this->bastService->feedback($id, [
            'notes' => $request->notes,
        ]);
    }

    /**
     * Fungsi ini untuk upload dokumen final memo penyaluran yang dipilih
     *
     * @param BastFinalUploadRequest $request
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function finalUpload(BastFinalUploadRequest $request, $id): void
    {
        $this->bastService->finalUpload($id, [
            'upload_file' => $request->attachment,
            'rab' => $request->rab,
            'receipt' => $request->receipt,
            'account' => $request->accountBook,
            'invoice' => $request->invoice,
        ]);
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
                Fpkk::class,
                $proposalId
            );
        }

        $this->bastService->delete($id);
    }

    /**
     * Fungsi ini untuk upload dokumen final memo penyaluran yang dipilih
     *
     * @return array
     * @throws \Throwable
     */
    public function getProcessedProposals(int $proposalId = null): array
    {
        $datas = [];

        $fpkkProposals = Fpkk::select('proposal_id')->whereHas('proposal', function ($query) {
            $query->where('type', ProposalType::TJSL);
        })
            ->where([
                ['status', ProposalStatus::DONE],
                ['is_proposal_selectable', true],
                ['allocated_budget', '<', FpkkBudgetThreshold::ONE_HUNDRED_MILLION]
            ])
            ->get();

        foreach ($fpkkProposals as $item) {
            $data = Proposal::with('beneficiary')->where('id', $item->proposal_id)->first();

            $datas[] = [
                'id' => $data->id,
                'name' => $data->proposal_number . ' - ' . $data->title,
                'beneficiary' => $data->beneficiary?->company_name,
                'secondary_party' => $data->beneficiary?->pic_name1,
            ];
        }

        $pksProposals = Pks::whereHas('proposal', function ($query) {
            $query->where('type', ProposalType::TJSL);
        })
            ->where([
                ['status', PksStatusEnum::PKS_APPROVED],
                ['is_proposal_selectable', true],
            ])
            ->pluck('proposal_id');

        foreach ($pksProposals as $item) {
            $data = Proposal::with('beneficiary')->where('id', (int)$item)->first();
            $datas[] = [
                'id' => $data->id,
                'name' => $data->proposal_number . ' - ' . $data->title,
                'beneficiary' => $data->beneficiary?->company_name,
                'secondary_party' => $data->beneficiary?->pic_name1,
            ];
        }

        if ($proposalId) {
            $proposalData = Proposal::where('id', $proposalId)
                ->with('beneficiary')
                ->first();

            $datas[] = [
                'id' => $proposalData->id,
                'name' => $proposalData->proposal_number . ' - ' . $proposalData->title,
                'beneficiary' => $proposalData->beneficiary?->company_name,
                'secondary_party' => $proposalData->beneficiary?->pic_name1,
            ];
        }

        return collect($datas)->unique()->values()->toArray();
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama BAST
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::BAST);
        $attachment = $templateForm->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
    }
}
