<?php

namespace App\Domain\Proposal\Services;

use Carbon\Carbon;
use App\Shareds\BaseService;
use App\Events\ApprovalEvent;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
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
    public function createWithAttachment(array $attributes, array $attrAttchment, string $status): void
    {
        DB::transaction(function () use ($attributes, $attrAttchment, $status) {
            $proposal = Proposal::where('id', $attributes['proposal_id'])->first();
            if ($proposal->type == ProposalType::TJSL) {
                updateProposalSelectability(
                    ['is_assigned_to_fpkk' => true],
                    ProposalDistributionMemo::class,
                    $proposal->id,
                );
            } else {
                updateProposalSelectability(
                    ['is_proposal_selectable' => false],
                    Assessment::class,
                    $proposal->id,
                );
            }

            $this->fpkk->fill($attributes)->saveOrFail();
            $this->fpkk->attachments()->create($attrAttchment);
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
        });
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
    public function updateWithAttachment(Fpkk $fpkk, array $attributes, array $attrAttchment, string $status): void
    {
        DB::transaction(function () use ($fpkk, $attributes, $attrAttchment, $status) {

            $oldFpkk = $fpkk->replicate();
            $fpkk->fill($attributes)->updateOrFail();

            if ($oldFpkk->proposal_id != $attributes['proposal_id']) {
                if ($oldFpkk->proposal->type == ProposalType::TJSL) {
                    updateProposalSelectability(
                        ['is_assigned_to_fpkk' => false],
                        ProposalDistributionMemo::class,
                        $oldFpkk->proposal_id,
                    );
                } else {
                    updateProposalSelectability(
                        ['is_proposal_selectable' => true],
                        Assessment::class,
                        $oldFpkk->proposal_id,
                    );
                }

                $proposal = Proposal::where('id', $attributes['proposal_id'])->first();
                if ($proposal->type == ProposalType::TJSL) {
                    updateProposalSelectability(
                        ['is_assigned_to_fpkk' => true],
                        ProposalDistributionMemo::class,
                        $proposal->id,
                    );
                } else {
                    updateProposalSelectability(
                        ['is_proposal_selectable' => false],
                        Assessment::class,
                        $proposal->id,
                    );
                }
            }

            $fpkk->attachments()->create($attrAttchment);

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
        });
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

            if ($fpkk->allocated_budget <= FpkkBudgetThreshold::FIFTY_MILLION) {
                $fpkk->phases()
                    ->where('role_id', Role::where('name', RoleList::TJSL_STAFF)->value('id'))
                    ->update([
                        'status' => PhaseStatus::PENDING,
                    ]);
                event(new ApprovalEvent($fpkk, RoleList::TJSL_STAFF, TriggerModuleName::FEEDBACK_REVISION));
            } else {
                $fpkk->phases()
                    ->where('role_id', Role::where('name', RoleList::DSP_DIVISION_HEAD)->value('id'))
                    ->update([
                        'status' => PhaseStatus::PENDING,
                    ]);
                event(new ApprovalEvent($fpkk, RoleList::DSP_DIVISION_HEAD, TriggerModuleName::FEEDBACK_REVISION));
            }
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

        $userRole = Auth::user()->role->name;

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

            if ($userRole == RoleList::TJSL_STAFF && $approvedBudget <= FpkkBudgetThreshold::FIFTY_MILLION) {
                $availableProposals[] = [
                    'id' => (int)$smiShareProposal->id,
                    'name' => $smiShareProposal->proposal_number . ' - ' . $smiShareProposal->title,
                    'budget' => (float)$approvedBudget,
                    'assessmentAttachment' => attachmentResource($smiShareProposalAttachment),
                    'memoAttachment' => null
                ];
            } elseif ($userRole == RoleList::DSP_DIVISION_HEAD && $approvedBudget > FpkkBudgetThreshold::FIFTY_MILLION) {
                $availableProposals[] = [
                    'id' => (int)$smiShareProposal->id,
                    'name' => $smiShareProposal->proposal_number . ' - ' . $smiShareProposal->title,
                    'budget' => (float)$approvedBudget,
                    'assessmentAttachment' => attachmentResource($smiShareProposalAttachment),
                    'memoAttachment' => null
                ];
            }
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

            if ($userRole == RoleList::TJSL_STAFF && $memoProposal->budget_realization <= FpkkBudgetThreshold::FIFTY_MILLION) {
                $availableProposals[] = [
                    'id' => (int)$memoProposal->proposal_id,
                    'name' => $memoProposal->proposal->proposal_number . ' - ' . $memoProposal->proposal->title,
                    'budget' => (float)$memoProposal->budget_realization,
                    'assessmentAttachment' => attachmentResource($assessmentAttachment),
                    'memoAttachment' => attachmentResource($distributionMemoAttachment)
                ];
            } elseif ($userRole == RoleList::DSP_DIVISION_HEAD && $memoProposal->budget_realization > FpkkBudgetThreshold::FIFTY_MILLION) {
                $availableProposals[] = [
                    'id' => (int)$memoProposal->proposal_id,
                    'name' => $memoProposal->proposal->proposal_number . ' - ' . $memoProposal->proposal->title,
                    'budget' => (float)$memoProposal->budget_realization,
                    'assessmentAttachment' => attachmentResource($assessmentAttachment),
                    'memoAttachment' => attachmentResource($distributionMemoAttachment)
                ];
            }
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
                    ->where('module_id',  $distributionMemoId)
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

        if ($fpkk->allocated_budget <= FpkkBudgetThreshold::FIFTY_MILLION) {
            $fpkk->phases()
                ->where('role_id', Role::where('name', RoleList::TJSL_STAFF)->value('id'))
                ->update([
                    'status' => PhaseStatus::APPROVED,
                ]);
        } else {
            $fpkk->phases()
                ->where('role_id', Role::where('name', RoleList::DSP_DIVISION_HEAD)->value('id'))
                ->update([
                    'status' => PhaseStatus::APPROVED,
                ]);
        }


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

        $roles = [RoleList::DAA_STAFF, RoleList::DAA_DIVISION_HEAD, RoleList::TJSL_COORDINATOR, RoleList::TJSL_FUNCTION_HEAD];

        if ($fpkk->fpkk_type == 1) {
            array_splice($roles, 3, 0, RoleList::DSP_DIVISION_HEAD);
        }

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
     * @param return int
     * @throws \Throwable
     */
    public function determineFpkkType(float $budget): int
    {
        if ($budget > FpkkBudgetThreshold::FIVE_HUNDRED_MILLION) {
            return 4;
        } elseif ($budget <= FpkkBudgetThreshold::FIVE_HUNDRED_MILLION && $budget > FpkkBudgetThreshold::TWO_HUNDRED_MILLION) {
            return 3;
        } elseif ($budget > FpkkBudgetThreshold::FIFTY_MILLION && $budget <= FpkkBudgetThreshold::TWO_HUNDRED_MILLION) {
            return 2;
        }
    }

    /**
     * Fungsi ini untuk mengirim data user yang memiliki role direktur
     *
     * @return array
     * @throws \Throwable
     */
    public function getDirectorUsers(): array
    {
        $data = [];
        $roleIds = Role::where('name', 'like', '%' . RoleList::DIRECTOR . '%')->pluck('id')->toArray();
        $users = User::with('role')->whereIn('role_id', $roleIds)->get();

        foreach ($users as $item) {
            $data[] = [
                'id' => $item->id,
                'name' => $item->name,
                'role_id' => $item->role_id,
                'role' => $item->role->name
            ];
        }

        return $data;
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
