<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Enums\RoleList;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use App\Events\FPKKHeadcountApproved;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Approval\Enums\ApprovalState;
use Illuminate\Database\Eloquent\Collection;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Services\FpkkService;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Http\Requests\Proposal\Fpkk\FpkkCreateRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkUpdateRequest;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Proposal\Constants\ProposalTypeConstant;
use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use App\Events\ApprovalEvent;
use App\Http\Requests\Proposal\Fpkk\AddHeadcountRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkApprovalRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkFinalUploadRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountApprovalRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkCreateAutosaveRequest;

class FpkkCrudApplication
{
    public function __construct(
        private readonly TemplateFormService $templateFormService,
        private readonly FpkkService $fpkkService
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
        $fpkkType = ProposalTypeConstant::DEFAULT_TYPE;

        if ($request['allocated_budget'] > FpkkBudgetThreshold::FIFTY_MILLION) {
            $fpkkType = $this->fpkkService->determineFpkkType($request['allocated_budget']);
        }

        $this->fpkkService->createWithAttachment(
            [
                'fpkk_number' => $request->fpkk_number,
                'allocated_budget' => $request->allocated_budget,
                'fpkk_type' => $fpkkType,
                'implementation_start_date' => $request->implementation_start_date ? Carbon::parse($request->implementation_start_date)->toDateString() : null,
                'implementation_end_date' => $request->implementation_end_date ? Carbon::parse($request->implementation_end_date)->toDateString() : null,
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

    public function createOrUpdateAutosave(FpkkCreateAutosaveRequest $request): Fpkk
    {
        $id = $request->id;

        $fpkkType = ProposalTypeConstant::DEFAULT_TYPE;

        // check alocation budget is more than 50 million
        if ($request['allocated_budget'] > FpkkBudgetThreshold::FIFTY_MILLION) {
            $fpkkType = $this->fpkkService->determineFpkkType($request['allocated_budget']);
        }

        // define data
        $data = [
            'fpkk_number' => $request->fpkk_number,
            'fpkk_type' => $fpkkType,
            'allocated_budget' => $request->allocated_budget,
            'implementation_start_date' => $request->implementation_start_date ? Carbon::parse($request->implementation_start_date)->toDateString() : null,
            'implementation_end_date' => $request->implementation_end_date ? Carbon::parse($request->implementation_end_date)->toDateString() : null,
            'activity_name' => $request->activity_name,
            'activity_description' => $request->activity_description,
            'proposal_id' => $request->proposal_id,
            'status' => $request->status,
        ];

        // if request id not empty then update data
        if(!empty($id)) {
            $this->fpkkService->updateWithAttachment(
                $this->find($id),
                $data,
                [
                    'upload_file' => $request->attachment
                ],
                $request->status,
                true
            );

            return $this->find($id);
        }

        // if request id empty then create data
        return $this->fpkkService->createWithAttachment(
            $data,
            [
                'upload_file' => $request->attachment
            ],
            $request['status']
        );
    }

    /**
     * Input new headcount_id data into selected fpkk model
     *
     * @param addHeadcountRequest $request
     * @param int $fpkkId
     * @return void
     * @throws \Throwable
     */
    public function addHeadcount(AddHeadcountRequest $request, int $fpkkId): void
    {
        DB::transaction(function () use ($request, $fpkkId) {
            $fpkk = $this->find($fpkkId);
            if ($fpkk->approvals()->first()) {
                $fpkk->approvals()->first()->update([
                    'notes' => null
                ]);
            }

            $fpkk->update([
                'headcount_id' => $request->headcount_id,
                'headcount_status' => ProposalStatus::DONE,
                'status' => ProposalStatus::APPROVAL,
            ]);

            $fpkk->phases()
                ->where('role_id', Role::where('name', RoleList::DAA_STAFF)->value('id'))
                ->update([
                    'status' => PhaseStatus::APPROVED,
                ]);

            $headcount = $fpkk->headcount()->first();
            event(new ApprovalEvent($fpkk, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVAL));
            event(new FPKKHeadcountApproved($headcount, $fpkk->allocated_budget));

            $fpkk->headcount()->update([
                'available_budget' => $headcount->available_budget - $fpkk->allocated_budget,
            ]);
        });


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
        $fpkkType = ProposalTypeConstant::DEFAULT_TYPE;

        if ($request['allocated_budget'] > FpkkBudgetThreshold::FIFTY_MILLION) {
            $fpkkType = $this->fpkkService->determineFpkkType($request['allocated_budget']);
        }

        $this->fpkkService->updateWithAttachment(
            $this->find($id),
            [
                'fpkk_number' => $request->fpkk_number,
                'fpkk_type' => $fpkkType,
                'allocated_budget' => $request->allocated_budget,
                'implementation_start_date' => $request->implementation_start_date ? Carbon::parse($request->implementation_start_date)->toDateString() : null,
                'implementation_end_date' => $request->implementation_end_date ? Carbon::parse($request->implementation_end_date)->toDateString() : null,
                'activity_name' => $request->activity_name,
                'activity_description' => $request->activity_description,
                'proposal_id' => $request->proposal_id,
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
    public function approved(FpkkApprovalRequest $request, int $id): void
    {
        $fpkk = $this->find($id);
        $this->fpkkService->approved($fpkk, $request);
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
        DB::transaction(function () use ($id) {
            $fpkk = $this->find($id);

            $fpkk->update([
                'headcount_status' => ProposalStatus::DONE,
                'status' => ProposalStatus::APPROVAL
            ]);

            $fpkk->approvals()->update([
                'state' => ApprovalState::PENDING,
                'notes' => null,
            ]);

            event(new FPKKHeadcountApproved($fpkk->headcount, $fpkk->allocated_budget));

            $fpkk->headcount()->update([
                'available_budget' => ($fpkk->headcount->available_budget) - ($fpkk->allocated_budget),
            ]);

            $fpkk->phases()
                ->where('role_id', Role::where('name', RoleList::DAA_DIVISION_HEAD)->value('id'))
                ->update([
                    'status' => PhaseStatus::APPROVED,
                ]);

            event(new ApprovalEvent($fpkk, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVAL));
        });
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
        $fpkk = $this->find($id);

        $fpkk->update([
            'headcount_status' => ProposalStatus::FEEDBACK,
        ]);
        $fpkk->approvals()->update([
            'state' => ApprovalState::FEEDBACK,
            'notes' => $request->notes,
        ]);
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
     * Fungsi ini untuk upload dokumen final memo penyaluran yang dipilih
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
     * Delete data by ID
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function delete(int $id, Proposal $proposal = null): void
    {
        if($proposal) {
            if ($proposal->type == ProposalType::TJSL) {
                updateProposalSelectability(
                    ['is_assigned_to_fpkk' => false],
                    ProposalDistributionMemo::class,
                    $proposal->id
                );
            } else {
                updateProposalSelectability(
                    ['is_proposal_selectable' => true],
                    Assessment::class,
                    $proposal->id
                );
            }
        }

        $this->fpkkService->delete($id);
    }

    /**
     * Fungsi ini untuk mengambil proposal yang sudah melalui proses memo atau assessment
     *
     * @return array
     */
    public function getProcessedProposals(int $id = null): array
    {
        return $this->fpkkService->getProposalsData($id);
    }

    /**
     * Fungsi ini untuk mengambil data headcount pada tahun ini
     *
     * @return Collection
     * @throws \Throwable
     */
    public function getCurrentYearHeadcount(): Collection
    {
        return $this->fpkkService->getCurrentYearHeadcount();
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama FPKK
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::FPKK);
        $attachment = $templateForm->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
    }

    /**
     * Dapatkan data path attachment yang terbaru dari FPKK
     *
     * @return string|null
     */
    public function getLatestAttachmentPath(int $id): ?string
    {
        $fpkk = $this->find($id);
        $attachment = $fpkk->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
    }
}
