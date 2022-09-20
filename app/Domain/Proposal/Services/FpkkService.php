<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use Illuminate\Support\Facades\DB;
use App\Domain\Common\Models\Phase;
use App\Domain\Proposal\Models\Fpkk;
use Illuminate\Support\Facades\Auth;
use App\Domain\Proposal\Enums\RoleList;
use App\Domain\Common\Models\Attachment;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\Headcount;
use App\Domain\Proposal\Enums\PhaseStatus;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Enums\HandoverType;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\DistributionMemoStatus;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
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
        'proposal'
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
     * Create new headcount data
     *
     * @return void
     * @throws \Throwable
     */
    public function createHeadcount(array $attributes): void
    {
        DB::transaction(function () use ($attributes) {

            Headcount::create($attributes);

            $headcount = Headcount::with('approvals')->latest()->first();
            $headcount->approvals()->create([
                'state' => ApprovalState::PENDING,
                'created_by' => Auth::id(),
            ]);
        });
    }

    /**
     * update headcount data
     *
     * @return void
     * @throws \Throwable
     */
    public function updateHeadcount(Headcount $headcount, array $attributes): void
    {
        $headcount->update($attributes);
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

            $fpkk->fill($attributes)->updateOrFail();

            if (count($attrAttchment) > 0) {
                Attachment::where('module_type', 'App\Domain\Proposal\Models\Fpkk')
                    ->where('module_id', $fpkk->id)
                    ->delete();
                $fpkk->attachments()->create($attrAttchment);
            }

            if ($status == ProposalStatus::DRAFT) {
                $this->fpkk->update([
                    'status' => ProposalStatus::PROCESS,
                ]);

                $this->createFpkkPhases($fpkk['id']);
            } elseif ($status == ProposalStatus::FEEDBACK) {
                $this->fpkk->update([
                    'status' => ProposalStatus::PROCESS,
                ]);

                $this->resolveFeedback($fpkk['id']);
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
    public function approved(Fpkk $fpkk, FpkkApprovalRequest $request, int $roleId, array $attributes): void
    {
        DB::transaction(function () use ($fpkk, $request, $roleId, $attributes) {
            if ($request['user_ids'] != null) {
                $requiredUserIds = explode(",", $request['user_ids']);
                $requiredUserIdsLength = count($requiredUserIds);
                for ($i = 0; $i < $requiredUserIdsLength; $i++) {
                    $fpkk->phases()->create([
                        'role_id' => $requiredUserIds[$i],
                        'status' => PhaseStatus::PENDING
                    ]);
                }
            }

            if (count($attributes) > 0) {
                Attachment::where('module_type', 'App\Domain\Proposal\Models\Fpkk')
                    ->where('module_id', $fpkk->id)
                    ->delete();
                $fpkk->attachments()->create(['upload_file' => $request['attachment']]);
            }

            if ($roleId) {
                $userId = User::where('role_id', $roleId)->value('id');
            }

            $fpkk->phases()
                ->where([
                    ['role_id', $roleId],
                    ['user_id', $userId ? $userId : null]
                ])
                ->update([
                    'status' => PhaseStatus::APPROVED,
                ]);

            $approvedPhasesCount = $fpkk->phases()->approved()->count();
            if ($requiredUserIdsLength > 0) {
                if ($requiredUserIdsLength == 1 && $approvedPhasesCount == 5) {
                    $fpkk->update([
                        'status' => ProposalStatus::UPLOAD,
                    ]);
                }
                if ($requiredUserIdsLength == 2 && $approvedPhasesCount == 6) {
                    $fpkk->update([
                        'status' => ProposalStatus::UPLOAD,
                    ]);
                }
                if ($requiredUserIdsLength == 3 && $approvedPhasesCount == 7) {
                    $fpkk->update([
                        'status' => ProposalStatus::UPLOAD,
                    ]);
                }
            } elseif ($approvedPhasesCount == 4) {
                $fpkk->update([
                    'status' => ProposalStatus::UPLOAD,
                ]);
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
        });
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

            $headcount = Headcount::where('fpkk_id', $id)->with('approvals')->first();

            $headcount->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            return $headcount;
        });
    }

    /**
     * Fungsi ini untuk mengubah feedback headcount
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function feedbackHeadcount(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {

            $headcount = Headcount::where('fpkk_id', $id)->with('approvals')->first();

            $headcount->approvals()->update([
                'notes' => $attributes['notes'],
                'approved_by' => Auth::id(),
            ]);

            return $headcount;
        });
    }

    /**
     * get required proposals for fpkk 
     * 
     * @return array
     */
    public function getProposalsData(): array
    {
        $availableProposals = [];

        $smiShareProposals = Proposal::whereHas('assessment', function($query) {
            $query->where('status', ProposalStatus::DONE);
            })
            ->with('assessment')
            ->where('type', ProposalType::SMI_SHARE)
            ->get();
            
        foreach ($smiShareProposals as $smiShareProposal) {

            $smiShareProposalAttachment = Attachment::where('module_type', 'App\Domain\Proposal\Models\Assessment')
                ->where('module_id', $smiShareProposal->assessment->id)
                ->latest()
                ->value('upload_file');

            $approvedBudget = $smiShareProposal['approved_budget'];

            if ($smiShareProposal->assessment->handover_type == HandoverType::TERMIN) {
                $terminPercentages = explode(",", $smiShareProposal['assessment']['stage_percentage']);

                $approvedBudget = $approvedBudget * ($terminPercentages[($smiShareProposal['assessment']['payment_stage']) - 1] / 100);
            }

            $availableProposals[] = [
                'id' => $smiShareProposal->id,
                'name' => $smiShareProposal->name,
                'budget' => $approvedBudget,
                'assessmentAttachment' => $smiShareProposalAttachment,
                'memoAttachment' => null
            ];
        }

        $memoProposals = ProposalDistributionMemo::with('proposal')
            ->where('is_assigned_to_fpkk', false)
            ->whereHas('distributionMemo', function ($query) {
                $query->where('status', DistributionMemoStatus::APPROVED);
            })->get();

        foreach ($memoProposals as $memoProposal) {

            $assessmentId = Assessment::where('proposal_id', $memoProposal['proposal_id'])->value('id');

            $assessmentAttachment = Attachment::where('module_type', 'App\Domain\Proposal\Models\Assessment')
                ->where('module_id', $assessmentId)
                ->latest()
                ->value('upload_file');

            $distributionMemoAttachment = Attachment::where('module_type', 'App\Domain\Proposal\Models\DistributionMemo')
                ->where('module_id', $memoProposal['distribution_memo_id'])
                ->latest()
                ->value('upload_file');

            $availableProposals[] = [
                'id' => $memoProposal->proposal_id,
                'name' => $memoProposal->proposal->name,
                'budget' => $memoProposal->budget_realization,
                'assessmentAttachment' => $assessmentAttachment,
                'memoAttachment' => $distributionMemoAttachment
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
    public function resolveFeedback(): void
    {
        $lastFeedback = Phase::where('status', PhaseStatus::FEEDBACK)->first();

        if ($lastFeedback == null) {
            return;
        }

        $lastFeedback->update(['status' => PhaseStatus::PENDING]);
    }

    public function createFpkkPhases(int $id): void
    {
        $roles = RoleList::getKeys(RoleList::DAA_STAFF, RoleList::DAA_DIVISION_HEAD, RoleList::TJSL_FUNCTION_HEAD);

        $this->fpkk->phases()
            ->where([
                ['module_type', 'App\Domain\Proposal\Models\Fpkk'],
                ['module_id', $id],
                ['role_id', Role::where('name', RoleList::TJSL_STAFF)->value('id')]
            ])
            ->update([
                'status' => PhaseStatus::APPROVED,
            ]);

        for ($i = 0; $i < 3; $i++) {
            $this->fpkk->phases()->create([
                'role_id' => Role::where('name', $roles[$i])->value('id'),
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
                'attachment_final_id' => $fpkk->attachments()->latest()->value('id'),
            ]);

            $fpkk->approvals()->update([
                'status' => ApprovalState::APPROVED,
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
}
