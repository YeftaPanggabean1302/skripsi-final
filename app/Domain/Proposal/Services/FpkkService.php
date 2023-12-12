<?php

namespace App\Domain\Proposal\Services;

use Carbon\Carbon;
use App\Shareds\BaseService;
use App\Events\ApprovalEvent;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Enums\RoleList;
use Illuminate\Support\Facades\DB;
use App\Domain\Proposal\Models\Fpkk;
use Illuminate\Support\Facades\Auth;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\Common\Models\Attachment;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\MasterData\Models\Headcount;
use App\Domain\Proposal\Enums\HandoverType;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Approval\Enums\ApprovalState;
use Illuminate\Database\Eloquent\Collection;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use App\Http\Requests\Proposal\Fpkk\FpkkApprovalRequest;

class FpkkService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachments',
        'proposal',
        'headcount'
    ];

    public function __construct(public readonly Fpkk $fpkk)
    {
        parent::__construct($fpkk);
    }

    /**
     * Create new data with attachment
     *
     * @param array $attributes
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function createWithAttachment(array $attributes, array $attrAttchment, string $status): Fpkk
    {
        $fpkk = DB::transaction(function () use ($attributes, $attrAttchment, $status) {
            $proposal = Proposal::where('id', $attributes['proposal_id'])->first();
            if ($status == ProposalStatus::PROCESS) {
                $this->conditionalUpdateToAssignedProposal(
                    $proposal->type == ProposalType::TJSL, $proposal->id,
                    ['is_assigned_to_fpkk' => true],
                    ['is_proposal_selectable' => false],
                );
            }

            $this->fpkk->fill($attributes)->saveOrFail();
            if(!empty($attrAttchment['upload_file'])) {
                $this->fpkk->attachments()->create($attrAttchment);
            }

            if ($status !== ProposalStatus::DRAFT) {
                $this->fpkk->phases()->create([
                    'role_id' => Role::where('name', RoleList::TJSL_STAFF)->value('id'),
                    'status' => PhaseStatus::PENDING,
                ]);
                $this->fpkk->approvals()->create([
                    'state' => ApprovalState::PENDING,
                    'created_by' => Auth::id(),
                ]);

                if ($status == ProposalStatus::PROCESS) {
                    $this->createFpkkPhases(Fpkk::latest()->value('id'));
                }
            }

            return $this->findById($this->fpkk->id);
        });

        return $fpkk;
    }

    /**
     * Update data with attachment
     *
     * @param fpkk $fpkk
     * @param array $attributes
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Fpkk $fpkk, array $attributes, array $attrAttchment, string $status, bool $isAutosave = false): void
    {
        requestLogTransaction('fpkk-update', $attributes, $fpkk->toArray());

        DB::transaction(function () use ($fpkk, $attributes, $attrAttchment, $status, $isAutosave) {
            activity()->disableLogging();

            $oldFpkk = $fpkk->replicate();
            if ($fpkk->status == ProposalStatus::DONE) {
                $fpkk->update(collect($attributes)->except('proposal_id', 'status', 'allocated_budget')->toArray());
            } else {
                $fpkk->update($attributes);
            }

            if ($status == ProposalStatus::PROCESS) {
                if ($oldFpkk->proposal_id != $attributes['proposal_id']) {
                    if ($oldFpkk->proposal) {
                        $this->conditionalUpdateToAssignedProposal(
                            $oldFpkk->proposal->type == ProposalType::TJSL, $oldFpkk->proposal_id,
                            ['is_assigned_to_fpkk' => false],
                            ['is_proposal_selectable' => true],
                        );
                    }

                    if ($proposal = Proposal::find($attributes['proposal_id'])) {
                        $this->conditionalUpdateToAssignedProposal(
                            $proposal->type == ProposalType::TJSL, $proposal->id,
                            ['is_assigned_to_fpkk' => true],
                            ['is_proposal_selectable' => false],
                        );
                    }
                } else {
                    $this->conditionalUpdateToAssignedProposal(
                        $fpkk->proposal->type == ProposalType::TJSL, $fpkk->proposal_id,
                        ['is_assigned_to_fpkk' => true],
                        ['is_proposal_selectable' => false],
                    );
                }
            }

            if(!empty($attrAttchment['upload_file'])) {
                $fpkk->attachments()->create($attrAttchment);
            }

            if ($status == ProposalStatus::PROCESS) {
                if ($oldFpkk->status == ProposalStatus::DRAFT) {
                    $fpkk->update([
                        'status' => ProposalStatus::PROCESS,
                    ]);

                    $this->createFpkkPhases($fpkk->id);
                } elseif ($oldFpkk->status == ProposalStatus::FEEDBACK) {
                    $fpkk->update([
                        'status' => ProposalStatus::APPROVAL,
                    ]);

                    $this->resolveFeedback($fpkk->id);
                }
            }

            if(!$isAutosave) {
                activity()->enableLogging();
                activityLogCustom(true, $fpkk, 'Mengubah data FPKK', 'updated');
            }
        });
    }

    /**
     * conditional update proposal selectability or assignment
     *
     * @param bool $condition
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
                ProposalDistributionMemo::class,
                $proposalId
            );
        } else {
            updateProposalSelectability(
                $valuesFalse,
                Assessment::class,
                $proposalId
            );
        }
    }

    /**
     * Fungsi ini untuk mengubah status approval menjadi approved
     *
     * @return void
     * @throws \Throwable
     */
    public function approved(Fpkk $fpkk, FpkkApprovalRequest $request): void
    {
        DB::transaction(function () use ($fpkk, $request) {
            if ($request['user_ids'] && $request['role_ids']) {
                for ($i = 0; $i < count($request['user_ids']); $i++) {
                    $fpkk->phases()->create([
                        'role_id' => $request['role_ids'][$i],
                        'user_id' => $request['user_ids'][$i],
                        'status' => PhaseStatus::PENDING
                    ]);
                }
            }

            $fpkk->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            $fpkk->phases()
                ->where([
                    ['role_id', $request->role_id],
                    ['user_id', $request->user_id ? $request->user_id : null]
                ])
                ->update([
                    'status' => PhaseStatus::APPROVED,
                    'approved_by' => Auth::id(),
                ]);

            $needApproval = $fpkk->phases()->where('status', PhaseStatus::PENDING)->first();

            if ($needApproval == null) {
                $fpkk->update([
                    'status' => ProposalStatus::UPLOAD_FINAL,
                ]);
            } else {
                $role = Role::where('id', $needApproval->role_id)->first();
                $fpkk->approver = Auth::user()->name;
                event(new ApprovalEvent($fpkk, $role->name, TriggerModuleName::APPROVED_REJECTED));
            }
        });
    }
    /**
     * Fungsi ini untuk mengubah status approval menjadi approved
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function feedback(Fpkk $fpkk, array $attributes, int $roleId, int $userId = null): void
    {
        DB::transaction(function () use ($fpkk, $attributes, $roleId, $userId) {
            $fpkk->approvals()->update([
                'notes' => $attributes['notes'],
                'approved_by' => Auth::id(),
            ]);

            $fpkk->update(['status' => ProposalStatus::FEEDBACK]);

            $fpkk->phases()
                ->where([['role_id', $roleId], ['user_id', $userId]])
                ->update([
                    'status' => PhaseStatus::FEEDBACK,
                ]);

            $fpkk->phases()
                ->where('role_id', Role::where('name', RoleList::TJSL_STAFF)->value('id'))
                ->update([
                    'status' => PhaseStatus::PENDING,
                ]);
            event(new ApprovalEvent($fpkk, RoleList::TJSL_STAFF, TriggerModuleName::FEEDBACK_REVISION));
        });
    }

    /**
     * get required proposals for fpkk
     *
     * @return array
     */
    public function getProposalsData(int $proposalId = null): array
    {
        $availableProposals = [];
        $smiShareProposals = Proposal::whereHas('assessment', function ($query) {
            $query->where([
                ['status', ProposalStatus::DONE],
                ['is_proposal_selectable', true]
            ]);
        })
            ->with('assessment')
            ->where('type', ProposalType::SMI_SHARE)
            ->get();

        foreach ($smiShareProposals as $smiShareProposal) {
            $smiShareProposalAttachment = Attachment::where('module_type', Assessment::class)
                ->where('module_id', $smiShareProposal->assessment->id)
                ->latest()
                ->value('upload_file');

            $approvedBudget = $smiShareProposal['approved_budget'];

            if ($smiShareProposal->assessment->handover_type == HandoverType::TERMIN) {
                $terminPercentages = explode(",", $smiShareProposal['assessment']['stage_percentage']);

                $approvedBudget = $approvedBudget * ($terminPercentages[($smiShareProposal['assessment']['payment_stage']) - 1] / 100);
            }

            $availableProposals[] = [
                'id' => (int)$smiShareProposal->id,
                'name' => $smiShareProposal->proposal_number . ' - ' . $smiShareProposal->title,
                'budget' => (float)$approvedBudget,
                'assessmentAttachment' => attachmentResource($smiShareProposalAttachment),
                'memoAttachment' => null
            ];
        }

        $memoProposals = ProposalDistributionMemo::with('proposal')
            ->where('is_assigned_to_fpkk', false)
            ->whereHas('distributionMemo', function ($query) {
                $query->where('status', ProposalStatus::DONE);
            })
            ->latest()
            ->get();

        foreach ($memoProposals as $memoProposal) {
            $assessmentId = Assessment::where('proposal_id', $memoProposal['proposal_id'])->value('id');

            $assessmentAttachment = Attachment::where('module_type', Assessment::class)
                ->where('module_id', $assessmentId)
                ->latest()
                ->value('upload_file');

            $distributionMemoAttachment = Attachment::where('module_type', DistributionMemo::class)
                ->where('module_id', $memoProposal['distribution_memo_id'])
                ->latest()
                ->value('upload_file');

            $availableProposals[] = [
                'id' => (int)$memoProposal->proposal_id,
                'name' => $memoProposal->proposal->proposal_number . ' - ' . $memoProposal->proposal->title,
                'budget' => (float)$memoProposal->budget_realization,
                'assessmentAttachment' => attachmentResource($assessmentAttachment),
                'memoAttachment' => attachmentResource($distributionMemoAttachment)
            ];
        }

        if ($proposalId) {
            $proposalData = Proposal::where('id', $proposalId)
                ->with('assessment')
                ->first();

            $approvedBudget = $proposalData['approved_budget'];
            if ($proposalData->assessment->handover_type == HandoverType::TERMIN) {
                $terminPercentages = explode(",", $proposalData['assessment']['stage_percentage']);

                $approvedBudget = $approvedBudget * ($terminPercentages[($proposalData['assessment']['payment_stage']) - 1] / 100);
            }

            $distributionMemoAttachment = null;
            if ($proposalData->type == ProposalType::TJSL) {
                $distributionMemoId = ProposalDistributionMemo::where('proposal_id', $proposalData->id)
                    ->latest()
                    ->value('distribution_memo_id');

                $distributionMemoAttachment = Attachment::where('module_type', DistributionMemo::class)
                    ->where('module_id', $distributionMemoId)
                    ->latest()
                    ->value('upload_file');
            }

            $assessmentAttachment = Attachment::where('module_type', Assessment::class)
                ->where('module_id', $proposalData->assessment->id)
                ->latest()
                ->value('upload_file');

            $availableProposals[] = [
                'id' => (int)$proposalData->id,
                'name' => $proposalData->proposal_number . ' - ' . $proposalData->title,
                'budget' => (float)$approvedBudget,
                'assessmentAttachment' => attachmentResource($assessmentAttachment),
                'memoAttachment' => $distributionMemoAttachment ? attachmentResource($distributionMemoAttachment) : null
            ];
        }

        return $availableProposals;
    }

    /**
     * Fungsi ini resolve status feedback phase fpkk
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function resolveFeedback(int $id): void
    {
        $fpkk = $this->findById($id);
        $lastFeedback = $fpkk->phases()->where('status', PhaseStatus::FEEDBACK)->first();

        if ($lastFeedback == null) {
            return;
        }

        $fpkk->approvals()->update([
            'notes' => null,
        ]);

        $fpkk->phases()
            ->where('role_id', Role::where('name', RoleList::TJSL_STAFF)->value('id'))
            ->update([
                'status' => PhaseStatus::APPROVED,
            ]);

        $lastFeedback->update(['status' => PhaseStatus::PENDING]);
    }

    /**
     * Fungsi ini untuk create phases fpkk
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function createFpkkPhases(int $id): void
    {
        $fpkk = $this->fpkk->find($id);
        $fpkk->phases()
            ->where([
                ['module_type', 'App\Domain\Proposal\Models\Fpkk'],
                ['module_id', $id],
                ['role_id', Role::where('name', RoleList::TJSL_STAFF)->value('id')]
            ])
            ->update([
                'status' => PhaseStatus::APPROVED,
            ]);

        $roles = [RoleList::DAA_STAFF, RoleList::TJSL_COORDINATOR];

        foreach ($roles as $role) {
            $fpkk->phases()->create([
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
            $fpkk = $this->fpkk->findOrFail($id);

            if (!empty($attributes['upload_file'])) {
                Attachment::where('module_type', 'App\Domain\Proposal\Models\Fpkk')
                    ->where('module_id', $id)
                    ->delete();
                $fpkk->attachments()->create($attributes);
            }
            $fpkk->update([
                'status' => ProposalStatus::DONE,
            ]);
            $fpkk->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);
        });
    }

    /**
     * Fungsi ini mencari fpkk tipe berapa
     *
     * @param float $budget
     * @return int int
     */
    public function determineFpkkType(float $budget): int
    {
        $result = 0;
        if ($budget > FpkkBudgetThreshold::FIVE_HUNDRED_MILLION) {
            $result = 4;
        } elseif ($budget <= FpkkBudgetThreshold::FIVE_HUNDRED_MILLION && $budget > FpkkBudgetThreshold::TWO_HUNDRED_MILLION) {
            $result = 3;
        } elseif ($budget > FpkkBudgetThreshold::FIFTY_MILLION && $budget <= FpkkBudgetThreshold::TWO_HUNDRED_MILLION) {
            $result = 2;
        }

        return $result;
    }

    /**
     * Fungsi ini untuk mengambil data headcount pada tahun ini
     *
     * @return Collection
     * @throws \Throwable
     */
    public function getCurrentYearHeadcount(): Collection
    {
        return Headcount::where('year', Carbon::now()->year)->get();
    }
}
