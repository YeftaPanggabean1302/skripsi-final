<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\IAM\Models\Role;
use App\Domain\Proposal\Enums\RoleList;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\MasterData\Models\Headcount;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Services\FpkkService;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
use App\Http\Requests\Proposal\Fpkk\FpkkCreateRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkUpdateRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkApprovalRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkFinalUploadRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountCreateRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountUpdateRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountApprovalRequest;

class FpkkCrudApplication
{
    public function __construct(
        private readonly FpkkService $fpkkService,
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
        return $this->fpkkService->findById($id);
    }

    /**
     * Create new data from attributes
     *
     * @return void
     */
    public function create(FpkkCreateRequest $request): void
    {
        $fpkkType = 1;

        if ($request['allocated_budget'] > FpkkBudgetThreshold::FIFTY_MILLION) {
            $fpkkType = $this->fpkkService->determineFpkkType($request['allocated_budget']);
        }

        $this->fpkkService->createWithAttachment(
            [
                'fpkk_number' => $request->fpkk_number,
                'allocated_budget' => $request->allocated_budget,
                'fpkk_type' => $fpkkType,
                'implementation_start_date' => $request->implementation_start_date,
                'implementation_end_date' => $request->implementation_end_date,
                'activity_name' => $request->activity_name,
                'activity_description' => $request->activity_description,
                'status' => $request->status,
                'proposal_id' => $request->proposal_id,
            ],
            [
                'upload_file' => $request->attachment
            ],
            $request['status']
        );
    }

    /**
     * Create new data from attributes
     *
     * @param HeadcountCreateRequest $request
     * @param int $id
     * @return void
     */
    public function createHeadcount(HeadcountCreateRequest $request, int $id): void
    {
        $this->fpkkService->createHeadcount([
            'fpkk_id' => $id,
            'headcount_load' => $request->headcount_load,
            'available_budget' => $request->available_budget,
        ]);

        $fpkk = $this->find($id);
        $fpkk->phases()
            ->where('role_id', Role::where('name', RoleList::DAA_STAFF)->value('id'))
            ->update([
                'status' => PhaseStatus::APPROVED,
        ]);
    }

    /**
     * Update data from attributes
     *
     * @param int $id
     * @param array $attributeValues
     * @return void
     */
    public function update(int $id, FpkkUpdateRequest $request): void
    {
        $currentStatus = $this->fpkkService->findById($id)->status;

        $this->fpkkService->updateWithAttachment(
            $this->find($id),
            [
                'fpkk_number' => $request->fpkk_number,
                'allocated_budget' => $request->allocated_budget,
                'implementation_start_date' => $request->implementation_start_date,
                'implementation_end_date' => $request->implementation_end_date,
                'activity_name' => $request->activity_name,
                'activity_description' => $request->activity_description,
                'status' => $request->status,
                'proposal_id' => $request->proposal_id,
            ],
            [
                'upload_file' => $request->attachment
            ],
            $currentStatus
        );
    }

    /**
     * Update new data from attributes
     *
     * @param HeadcountUpdateRequest $request
     * @param int $id
     * @return void
     */
    public function updateHeadcount(HeadcountUpdateRequest $request, int $id): void
    {
        $headcount = Headcount::where('fpkk_id', $id)->get();
        $this->fpkkService->updateHeadcount($headcount, [
            'headcount_load' => $request->headcount_load,
            'available_budget' => $request->available_budget,
        ]);

        $this->fpkkService->resolveFeedback($id);
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param int $proposal_id
     * @return void
     */
    public function createNewApproval(int $id): void
    {
        $fpkk = $this->find($id);
        $fpkk->approvals()->create([
            'state' => ApprovalState::PENDING,
            'created_by' => $fpkk->created_by,
        ]);
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di setujui
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function approved(FpkkApprovalRequest $request, int $id): void
    {
        $this->fpkkService->approved($this->find($id), $request, $request['role_id'], [
            'upload_file' => $request->attachment
        ]);
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini perlu revisi
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function feedback(FpkkApprovalRequest $request, int $id): void
    {
        $this->fpkkService->feedback(
            $this->find($id),
            ['notes' => $request->notes],
            $request['role_id'],
            $request['user_id']
        );
    }

    /**
     * Fungsi ini untuk mengubah approve headcount
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function approvedHeadcount(int $id): void
    {
        $this->fpkkService->approvedHeadcount($id);

        $fpkk = $this->find($id);
        $fpkk->phases()
            ->where('role_id', Role::where('name', RoleList::DAA_DIVISION_HEAD)->value('id'))
            ->update([
                'status' => PhaseStatus::APPROVED,
        ]);
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini perlu revisi
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function feedbackHeadcount(int $id, HeadcountApprovalRequest $request): void
    {
        $this->fpkkService->feedbackHeadcount(
            $id,
            [
                'notes' => $request->notes,
            ]
        );

        $fpkk = $this->find($id);
        $fpkk->phases()
            ->where('role_id', Role::where('name', RoleList::DAA_DIVISION_HEAD)->value('id'))
            ->update([
                'status' => PhaseStatus::FEEDBACK,
            ]);
        $fpkk->phases()
            ->where('role_id', Role::where('name', RoleList::DAA_STAFF)->value('id'))
            ->update([
                'status' => PhaseStatus::PENDING,
            ]);
    }

    /**
     * Fungsi ini untuk upload dokumen final penyaluran memo yang dipilih
     *
     * @param FpkkFinalUploadRequest $request
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function finalUpload(FpkkFinalUploadRequest $request, $id): void
    {
        $this->fpkkService->finalUpload(
            $id,
            [
                'upload_file' => $request->attachment,
            ]
        );
    }

    /**
     * Fungsi ini untuk mengambil proposal yang sudah melalui proses memo atau assessment
     *
     * @return array
     */
    public function getProcessedProposals(): array
    {
        return $this->fpkkService->getProposalsData();
    }
}
