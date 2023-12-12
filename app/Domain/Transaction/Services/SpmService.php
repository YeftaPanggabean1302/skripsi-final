<?php

namespace App\Domain\Transaction\Services;

use App\Shareds\BaseService;
use App\Events\ApprovalEvent;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Enums\RoleList;
use Illuminate\Support\Facades\DB;
use App\Domain\Proposal\Models\Bast;
use App\Domain\Proposal\Models\Fpkk;
use Illuminate\Support\Facades\Auth;
use App\Domain\Transaction\Models\Spm;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Transaction\Enums\SpmBudgetThreshold;
use App\Http\Requests\Transaction\Spm\SpmApprovalRequest;

class SpmService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachments',
        'beneficiaryDocuments',
        'proposal',
        'phases'
    ];

    public function __construct(public readonly Spm $spm)
    {
        parent::__construct($spm);
    }

    /**
     * conditional update proposal selectability or assignment
     *
     * @param boolean $condition
     * @param integer $proposalId
     * @param array $valuesTrue
     * @param array $valuesFalse
     * @return void
     */
    public function conditionalUpdateToAssignedProposal(bool $condition, int $proposalId, array $valuesTrue, array $valuesFalse): void
    {
        if ($condition) {
            updateProposalSelectability(
                $valuesTrue,
                Bast::class,
                $proposalId,
            );
        } else {
            updateProposalSelectability(
                $valuesFalse,
                Fpkk::class,
                $proposalId,
            );
        }
    }

    /**
     * Create new data with attachment
     *
     * @param array $attributes
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function createWithAttachment(array $attributes, array $attrAttchment): void
    {
        DB::transaction(function () use ($attributes, $attrAttchment) {
            $latestSpm = $this->spm->create($attributes);
            $latestSpmId = $latestSpm->id;

            // jika ada request proposal_id untuk pengecekan type proposal dan di update berdasarkan proposal
            if ($latestSpm->status === ProposalStatus::APPROVAL) {
                if(isset($attributes['proposal_id']) && !empty($attributes['proposal_id'])) {
                    $proposal = Proposal::find($attributes['proposal_id']);
                    $this->conditionalUpdateToAssignedProposal(
                        $proposal->type === ProposalType::TJSL, $proposal->id,
                        ['is_proposal_selectable' => false],
                        ['is_proposal_selectable' => false],
                    );
                }
            }

            if(!empty($attrAttchment['upload_file'])) {
                $this->spm->attachments()->create($attrAttchment);
            }

            // menjalankan proses approval
            if ($latestSpm->status === ProposalStatus::APPROVAL) {
                $this->spm->phases()->create([
                    'role_id' => Role::where('name', RoleList::TJSL_STAFF)->value('id'),
                    'status' => PhaseStatus::PENDING,
                ]);
                $this->spm->approvals()->create([
                    'state' => ApprovalState::PENDING,
                    'created_by' => Auth::id(),
                ]);

                if ($latestSpm->status === ProposalStatus::APPROVAL) {
                    $this->createSpmPhase($latestSpmId);
                    event(new ApprovalEvent(
                        $this->spm,
                        RoleList::TJSL_COORDINATOR,
                        TriggerModuleName::APPROVAL
                    ));
                }
            }

            if (isset($attributes['beneficiary_document_ids']) && count($attributes['beneficiary_document_ids']) > 0) {
                $this->storeDocumentIds($latestSpmId, $attributes['beneficiary_document_ids']);
            }
        });
    }

    /**
     * Update data with attachment
     *
     * @param Spm $spm
     * @param array $attributes
     * @param array $attrAttchment
     * @param string $status
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Spm $spm, array $attributes, array $attrAttchment, string $status, bool $isAutosave = false): void
    {
        DB::transaction(function () use ($spm, $attributes, $attrAttchment, $status, $isAutosave) {
            requestLogTransaction('spm-update', $attributes, $spm->toArray());
            activity()->disableLogging();

            $oldSpm = $spm->replicate();
            if ($status === ProposalStatus::DONE) {
                $spm->update(collect($attributes)->except('status', 'proposal_id')->toArray());
            } else {
                $spm->update($attributes);
            }

            // jika ada perubahan proposal_id
            if(isset($attributes['proposal_id']) && !empty($attributes['proposal_id'])) {
                // jika proposal_id sebelumnya tidak sama dengan proposal_id yang baru
                if ($oldSpm->proposal_id != $attributes['proposal_id']) {
                    // jika proposal_id sebelumnya tidak kosong, maka update proposal_id sebelumnya menjadi selectable
                    if($oldSpm->proposal) {
                        $this->conditionalUpdateToAssignedProposal(
                            $oldSpm->proposal->type == ProposalType::TJSL, $oldSpm->proposal_id,
                            ['is_proposal_selectable' => true],
                            ['is_proposal_selectable' => true],
                        );
                    }

                    // jika proposal_id yang baru tidak kosong, maka update proposal_id yang baru menjadi tidak selectable
                    if ($proposal = Proposal::find($attributes['proposal_id'])) {
                        $this->conditionalUpdateToAssignedProposal(
                            $proposal->type == ProposalType::TJSL, $proposal->id,
                            ['is_proposal_selectable' => false],
                            ['is_proposal_selectable' => false],
                        );
                    }
                }
            }

            // jika ada perubahan upload_file
            if(!empty($attrAttchment['upload_file'])) {
                $spm->attachments()->create($attrAttchment);
            }

            // jika ada perubahan beneficiary_document_ids
            if (!empty($attributes['beneficiary_document_ids'])) {
                $this->updateDocumentIds($spm, $attributes['beneficiary_document_ids']);
            }

            // jika ada perubahan status
            if ($status == ProposalStatus::APPROVAL) {
                if ($oldSpm->status == ProposalStatus::DRAFT) {
                    $spm->update([
                        'status' => ProposalStatus::APPROVAL,
                    ]);

                    $this->createSpmPhase($spm->id);

                    event(new ApprovalEvent(
                        $this->spm,
                        RoleList::TJSL_COORDINATOR,
                        TriggerModuleName::APPROVAL
                    ));
                } elseif ($oldSpm->status == ProposalStatus::FEEDBACK) {
                    $spm->update([
                        'status' => ProposalStatus::APPROVAL,
                    ]);

                    $this->resolveFeedback($spm->id);
                }
            }

            if(!$isAutosave) {
                activity()->enableLogging();
                activityLogCustom(true, $spm, 'Mengubah data SPM', 'updated');
            }
        });
    }

    /**
     * Create new data with attachment
     *
     * @param array $attributes
     * @param array $attrAttchment
     * @param int|null $id
     * @return void
     * @throws \Throwable
     */
    public function createOrUpdateAutosaveWithAttachment(array $attributes, array $attrAttchment, ?int $id = null): Spm
    {
        if(!empty($id)) {
            $spm = $this->findById($id);
            $this->updateWithAttachment($spm, $attributes, $attrAttchment, $attributes['status']);

            return $this->findById($id);
        }

        $this->createWithAttachment($attributes, $attrAttchment);

        return $this->findById($this->spm->latest()->value('id'));
    }

    /**
     * cr
     *
     * @param int $spmId
     * @param array $beneficiaryDocumentIds
     * @return void
     * @throws \Throwable
     */
    public function storeDocumentIds(int $spmId, array $beneficiaryDocumentIds): void
    {
        if (!$beneficiaryDocumentIds) {
            return;
        }

        $spm = $this->findById($spmId);
        foreach ($beneficiaryDocumentIds as $item) {
            $spm->beneficiaryDocuments()->attach($item);
        }
    }

    /**
     * Update data with attachment
     *
     * @param int $spmId
     * @param array $beneficiaryDocumentIds
     * @return void
     * @throws \Throwable
     */
    public function updateDocumentIds(Spm $spm, array $beneficiaryDocumentIds): void
    {
        $pivotBeneficiaryDocumentIds = $spm->beneficiaryDocuments()->pluck('id')->toArray();

        if (!$beneficiaryDocumentIds) {
            if ($pivotBeneficiaryDocumentIds) {
                foreach ($pivotBeneficiaryDocumentIds as $item) {
                    $spm->beneficiaryDocuments()->detach($item);
                }
            }
            return;
        }

        foreach ($pivotBeneficiaryDocumentIds as $item) {
            if (!in_array($item, $beneficiaryDocumentIds)) {
                $spm->beneficiaryDocuments()->detach($item);
            }
        }

        foreach ($beneficiaryDocumentIds as $item) {
            if (!in_array($item, $pivotBeneficiaryDocumentIds)) {
                $spm->beneficiaryDocuments()->attach($item);
            }
        }
    }

    /**
     * Fungsi ini untuk mengubah status approval menjadi approved
     *
     * @return void
     * @throws \Throwable
     */
    public function approved(Spm $spm, SpmApprovalRequest $request): void
    {
        DB::transaction(function () use ($spm, $request) {
            if ($request['user_ids'] && $request['role_ids']) {
                for ($i = 0; $i < count($request['user_ids']); $i++) {
                    $spm->phases()->create([
                        'role_id' => $request['role_ids'][$i],
                        'user_id' => $request['user_ids'][$i],
                        'status' => PhaseStatus::PENDING
                    ]);
                }
            }

            $spm->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            $spm->phases()
                ->where([
                    ['role_id', $request->role_id],
                    ['user_id', $request->user_id ? $request->user_id : null]
                ])
                ->update([
                    'status' => PhaseStatus::APPROVED,
                    'approved_by' => Auth::id(),
                ]);

            $needApproval = $spm->phases()->where('status', PhaseStatus::PENDING)->first();

            if ($needApproval == null) {
                $spm->update([
                    'status' => ProposalStatus::UPLOAD_FINAL,
                ]);
                $spm->approvals()->update([
                    'state' => ApprovalState::APPROVED,
                ]);
            }

            $roleName = Role::where('id', $request->role_id)->value('name');
            event(new ApprovalEvent(
                $spm,
                $roleName,
                TriggerModuleName::APPROVED_REJECTED
            ));
        });
    }
    /**
     * Fungsi ini untuk mengubah status approval menjadi approved
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function feedback(Spm $spm, array $attributes, int $roleId, int $userId = null): void
    {
        DB::transaction(function () use ($spm, $attributes, $roleId, $userId) {
            $spm->approvals()->update([
                'state' => ApprovalState::FEEDBACK,
                'notes' => $attributes['notes'],
                'approved_by' => Auth::id(),
            ]);
            $spm->update(['status' => ProposalStatus::FEEDBACK]);
            $spm->phases()
                ->where([
                    ['role_id', $roleId],
                    ['user_id', $userId == null ? null : $userId]
                ])
                ->update([
                    'status' => PhaseStatus::FEEDBACK,
                ]);

            $spm->phases()
                ->where('role_id', Role::where('name', RoleList::TJSL_STAFF)->value('id'))
                ->update([
                    'status' => PhaseStatus::PENDING,
                ]);

            event(new ApprovalEvent(
                $spm,
                RoleList::TJSL_STAFF,
                TriggerModuleName::FEEDBACK_REVISION
            ));
        });
    }

    /**
     * Fungsi ini resolve status feedback phase spm
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function resolveFeedback(int $id): void
    {
        $spm = $this->findById($id);
        $lastFeedback = $spm->phases()->where('status', PhaseStatus::FEEDBACK)->first();

        if ($lastFeedback == null) {
            return;
        }

        $spm->phases()
            ->where('role_id', Role::where('name', RoleList::TJSL_STAFF)->value('id'))
            ->update([
                'status' => PhaseStatus::APPROVED,
            ]);

        $lastFeedback->update(['status' => PhaseStatus::PENDING]);

        $roleName = Role::where('id', $lastFeedback->role_id)->value('name');
        event(new ApprovalEvent(
            $this->spm,
            $roleName,
            TriggerModuleName::APPROVAL
        ));
    }

    public function createSpmPhase(int $id): void
    {
        $spm = $this->spm->find($id);
        $spm->phases()
            ->where('role_id', Role::where('name', RoleList::TJSL_STAFF)->value('id'))
            ->update([
                'status' => PhaseStatus::APPROVED,
            ]);

        $roles = [RoleList::TJSL_COORDINATOR];

        foreach ($roles as $role) {
            $spm->phases()->create([
                'role_id' => Role::where('name', $role)->value('id'),
                'status' => PhaseStatus::PENDING,
            ]);
        }
    }


    /**
     * Fungsi ini untuk menjalankan update final upload
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function finalUpload(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {
            $spm = $this->spm->findOrFail($id);

            $proposalData = Proposal::with('assessment')->where('id', $spm->proposal_id)->first();

            $this->updateProposalUsability($proposalData);

            if (!empty($attributes['upload_file'])) {
                $spm->attachments()->create($attributes);
            }
            $spm->update([
                'status' => ProposalStatus::DONE,
            ]);
            $spm->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);
        });
    }

    /**
     * Fungsi ini mencari spm tipe berapa
     *
     * @param float $budget
     * @return int
     * @throws \Throwable
     */
    public function determineSpmType(float $budget): int
    {
        if ($budget > SpmBudgetThreshold::FIVE_HUNDRED_MILLION) {
            return 3;
        } elseif ($budget > SpmBudgetThreshold::TWO_HUNDRED_MILLION && $budget <= SpmBudgetThreshold::FIVE_HUNDRED_MILLION) {
            return 2;
        } else {
            return 1;
        }
    }

    /**
     * Fungsi ini untuk menentukan apakah proposal masih bisa dipakai atau tidak
     *
     * @param Proposal $proposal
     * @return void
     * @throws \Throwable
     */
    public function updateProposalUsability(Proposal $proposal): void
    {
        if ($proposal->assessment()->first()->stage_percentage == null) {
            $proposal->update([
                'is_usable' => false,
            ]);
            return;
        }

        $stagePercentages = explode(",", $proposal->assessment()->first()->stage_percentage);

        if ($proposal->assessment()->first()->payment_stage == count($stagePercentages)) {
            $proposal->update([
                'is_usable' => false,
            ]);
        } else {
            $proposal->assessment()->update([
                'payment_stage' => ($proposal->assessment->payment_stage) + 1,
                'is_proposal_selectable' => true,
            ]);
            $proposal->update([
                'is_assigned_to_memo' => false,
            ]);
        }
    }

    /**
     * Fungsi ini untuk mengirim data user yang memiliki role direktur
     *
     * @return array
     * @throws \Throwable
     */
    public function getFinalProposals(int $id = null): array
    {
        $data = [];
        $finalBastProposalDatas = Bast::where([
            ['status', ProposalStatus::DONE],
            ['is_proposal_selectable', true]
        ])
            ->with('proposal')
            ->whereHas('proposal', function ($query) {
                $query->where([
                    ['is_usable', true],
                    ['type', ProposalType::TJSL]
                ]);
            })
            ->get();

        $finalFpkkProposalDatas = Fpkk::where([
            ['status', ProposalStatus::DONE],
            ['is_proposal_selectable', true]
        ])
            ->with('proposal')
            ->whereHas('proposal', function ($query) {
                $query->where([
                    ['is_usable', true],
                    ['type', ProposalType::SMI_SHARE]
                ]);
            })
            ->get();

        foreach ($finalBastProposalDatas as $item) {
            $data[] = [
                'id' => $item->proposal->id,
                'name' => $item->proposal->proposal_number . ' - ' . $item->proposal->title,
            ];
        }

        foreach ($finalFpkkProposalDatas as $item) {
            $data[] = [
                'id' => $item->proposal->id,
                'name' => $item->proposal->proposal_number . ' - ' . $item->proposal->title,
            ];
        }

        if ($id) {
            $proposalData = Proposal::where('id', $id)->first();
            $data[] = [
                'id' => $proposalData->id,
                'name' => $proposalData->proposal_number . ' - ' . $proposalData->title,
            ];
        }

        return $data;
    }

    /**
     * Delete SPM by id, including its beneficiary documents.
     *
     * @param int $id The SPM id.
     * @return void
     * @throws \Throwable
     */
    public function delete(int $id): void
    {
        $spm = $this->spm->findOrFail($id);

        $spm->beneficiaryDocuments()->detach();

        $spm->deleteOrFail();
    }
}
