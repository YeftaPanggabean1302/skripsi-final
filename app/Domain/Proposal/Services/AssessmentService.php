<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\IAM\Services\RoleService;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Proposal\Enums\AssessmentRolePhase;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Assessment;
use App\Events\ApprovalEvent;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class AssessmentService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachments',
        'proposal',
        'approvals',
        'activities',
    ];

    public function __construct(
        private readonly Assessment  $assessment,
        private readonly RoleService $roleService,
    ) {
        parent::__construct($assessment);
    }

    /**
     * Create new data with attachment
     *
     * @param array $attributes
     * @param array $attrProposals
     * @param array $attrAttchment
     * @return Assessment
     * @throws \Throwable
     */
    public function createWithAttachment(array $attributes, array $attrProposals, array $attrAttchment): Assessment
    {
        return DB::transaction(function () use ($attributes, $attrProposals, $attrAttchment) {
            return tap($this->assessment->newModelInstance($attributes), function ($instance) use ($attrProposals, $attrAttchment) {
                $instance->save();
                $instance->proposal->update($attrProposals);
                $instance->attachments()->create($attrAttchment);

                if ($instance->status  === ProposalStatus::APPROVAL) {
                    $this->createPhases($instance);
                    $this->updateOrCreateApproval($instance->proposal_id);

                    $role = $instance->phases()->notApproved()->first()->role;
                    event(new ApprovalEvent($instance, $role->name, TriggerModuleName::APPROVAL));
                }
            });
        });
    }

    /**
     * Fungsi ini untuk membuat data proses assessment approval baru/perbarui
     *
     * @param int $proposal_id
     * @return void
     */
    public function updateOrCreateApproval(int $proposal_id): void
    {
        $assessment = $this->findByProposalId($proposal_id);
        $assessment->approvals()->updateOrCreate([
            'state' => ApprovalState::FEEDBACK,
        ], [
            'state' => ApprovalState::PENDING,
            'created_by' => $assessment->created_by,
        ]);
    }

    /**
     * Fungsi ini untuk menyimpan data phase berdasarkan roles dengan status default PENDING
     *
     * @param Assessment $assessment
     * @return void
     */
    public function createPhases(Assessment $assessment): void
    {
        $assessment->phases()->createMany(
            collect(AssessmentRolePhase::getValues())->map(function ($role) {
                return [
                    'role_id' => $this->roleService->findByName($role)->id,
                    'status' => PhaseStatus::PENDING,
                ];
            })->toArray()
        );
    }

    /**
     * Update data with attachment
     *
     * @param Assessment $assessment
     * @param array $attributes
     * @param array $attrProposals
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Assessment $assessment, array $attributes, array $attrProposals, array $attrAttchment): void
    {
        DB::transaction(function () use ($assessment, $attributes, $attrProposals, $attrAttchment) {
            return tap($assessment->update($attributes), function () use ($assessment, $attrProposals, $attrAttchment) {
                $assessment->proposal->update($attrProposals);
                if (!empty($attrAttchment['upload_file'])) {
                    $assessment->attachments()->create($attrAttchment);
                }

                if ($assessment->status === ProposalStatus::APPROVAL) {
                    $this->createPhases($assessment);
                    $this->updateOrCreateApproval($assessment->proposal_id);

                    if ($phase = $assessment->phases()->notApproved()->first()) {
                        event(new ApprovalEvent($assessment, $phase->role->name, TriggerModuleName::APPROVAL));
                    }
                }
            });
        });
    }

    /**
     * Fungsi ini untuk mencari data berdasarkan proposal_id
     *
     * @param int $proposal_id
     * @return Model|Builder|Assessment
     */
    public function findByProposalId(int $proposal_id): Model|Builder|Assessment
    {
        return $this->assessment->where('proposal_id', $proposal_id)->firstOrFail();
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di setujui
     *
     * @param Assessment $assessment
     * @return void
     * @throws \Throwable
     */
    public function approved(Assessment $assessment): void
    {
        DB::transaction(function () use ($assessment) {
            $phases = $assessment->phases()->notApproved();
            if ($phases->count() <= 1) {
                $assessment->update(['status' => ProposalStatus::UPLOAD_FINAL]);
            }

            $assessment->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            if ($phase = $phases->first()) {
                $phase->update([
                    'status' => PhaseStatus::APPROVED,
                    'approved_by' => Auth::id(),
                ]);
                event(new ApprovalEvent($assessment, $phase->role->name, TriggerModuleName::APPROVED_REJECTED));
            }
        });
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di tolak
     *
     * @param Assessment $assessment
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function rejected(Assessment $assessment, array $attributes): void
    {
        DB::transaction(function () use ($assessment, $attributes) {
            $assessment->update(['status' => ApprovalState::REJECTED]);
            $assessment->proposal->update(['is_rejected' => true]);
            $assessment->approvals()->update([
                'state' => ApprovalState::REJECTED,
                'approved_by' => Auth::id(),
            ]);
            $assessment->approvals()->first()->attachment()->create(collect($attributes)->only('upload_file')->toArray());

            if ($phase = $assessment->phases()->notApproved()->first()) {
                event(new ApprovalEvent($assessment, $phase->role->name, TriggerModuleName::APPROVED_REJECTED));
            }
        });
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di proses ulang dalam bentuk revisi
     *
     * @param Assessment $assessment
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function feedback(Assessment $assessment, array $attributes): void
    {
        DB::transaction(function () use ($assessment, $attributes) {
            $assessment->update(['status' => ApprovalState::FEEDBACK]);
            $assessment->approvals()->update([
                'state' => ApprovalState::FEEDBACK,
                'approved_by' => Auth::id(),
                'notes' => $attributes['notes'],
            ]);
            $assessment->phases()->notApproved()->first()->update([
                'status' => PhaseStatus::FEEDBACK,
                'description' => $attributes['notes'],
            ]);
            event(new ApprovalEvent($assessment, RoleList::TJSL_STAFF, TriggerModuleName::FEEDBACK_REVISION));
        });
    }

    /**
     * Fungsi ini untuk menjalankan update final upload
     *
     * @param Assessment $assessment
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function finalUpload(Assessment $assessment, array $attributes): void
    {
        DB::transaction(function () use ($assessment, $attributes) {
            $assessment->update(['status' => ProposalStatus::DONE]);
            $assessment->proposal->update(['phase' => ProposalPhaseType::DONE]);
            if (!empty($attributes['upload_file'])) {
                $assessment->attachments()->create($attributes);
            }
        });
    }
}
