<?php

namespace App\Domain\Transaction\Services;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\IAM\Services\RoleService;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Transaction\Enums\PksRolePhase;
use App\Domain\Transaction\Enums\PksStatusEnum;
use App\Domain\Transaction\Models\Pks;
use App\Events\ApprovalEvent;
use App\Shareds\BaseService;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class PksService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'proposal',
        'beneficiaryDocuments',
        'attachmentSheets',
        'attachmentFinals',
        'attachmentVerbals',
        'approvals',
        'phases',
    ];

    public function __construct(
        private readonly Pks $pks,
        private readonly RoleService $roleService,
    ) {
        parent::__construct($pks);
    }

    /**
     * Service aksi untuk update data bersama attachment
     *
     * @param Pks $pks
     * @param array $attributes
     * @param array $attrAttachments
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Pks $pks, array $attributes, array $attrAttachments): void
    {
        DB::transaction(function () use ($pks, $attributes, $attrAttachments) {
            return tap($pks->update($attributes), function () use ($pks, $attrAttachments) {
                if (!empty($attrAttachments['upload_file'])) {
                    $pks->attachmentSheets()->create($attrAttachments);
                }

                if ($pks->status === PksStatusEnum::PKS_APPROVAL) {
                    $this->updateOrCreateApproval($pks);
                    if ($pks->phases()->count() < 1) {
                        $this->createPhases($pks);
                    }

                    if ($phase = $pks->phases()->notApproved()->first()) {
                        event(new ApprovalEvent($pks, $phase->role->name, TriggerModuleName::APPROVAL));
                        event(new ApprovalEvent($pks, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVAL));
                    }
                }
            });
        });
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param Pks $pks
     * @return void
     */
    public function updateOrCreateApproval(Pks $pks): void
    {
        $pks->approvals()->updateOrCreate([
            'state' => ApprovalState::FEEDBACK,
        ], [
            'state' => ApprovalState::PENDING,
            'created_by' => $pks->updated_by,
        ]);
    }

    /**
     * Fungsi ini untuk menyimpan data phase berdasarkan roles dengan status default PENDING
     *
     * @param Pks $pks
     * @return void
     */
    public function createPhases(Pks $pks): void
    {
        $pks->phases()->createMany(
            collect(PksRolePhase::getValues())->map(function ($role) {
                return [
                    'role_id' => $this->roleService->findByName($role)->id,
                    'status' => PhaseStatus::PENDING,
                ];
            })->toArray()
        );
    }

    /**
     * Fungsi ini untuk melakukan pengajuan di setujui
     *
     * @param Pks $pks
     * @return void
     * @throws \Throwable
     */
    public function approved(Pks $pks): void
    {
        DB::transaction(function () use ($pks) {
            return tap($pks, function ($instance) {
                $instance->update(['status' => $this->getStatusByPhases($instance)]);
                $instance->approvals()->update([
                    'state' => ApprovalState::APPROVED,
                    'approved_by' => Auth::id(),
                ]);

                if ($phase = $instance->phases()->notApproved()->first()) {
                    $phase->update([
                        'status' => PhaseStatus::APPROVED,
                        'approved_by' => Auth::id(),
                    ]);
                    event(new ApprovalEvent($instance, $phase->role->name, TriggerModuleName::APPROVED_REJECTED));
                    event(new ApprovalEvent($instance, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVED_REJECTED));
                }
            });
        });
    }

    /**
     * Fungsi ini untuk melakukan pengajuan di feedback agar di perbaiki pengajuannya
     *
     * @param Pks $pks
     * @param string $notes
     * @return void
     * @throws \Throwable
     */
    public function feedback(Pks $pks, string $notes): void
    {
        DB::transaction(function () use ($pks, $notes) {
            return tap($pks, function ($instance) use ($notes) {
                $instance->update(['status' => PksStatusEnum::PKS_FEEDBACK]);
                $instance->approvals()->update([
                    'state' => ApprovalState::FEEDBACK,
                    'approved_by' => Auth::id(),
                    'notes' => $notes,
                ]);
                $instance->phases()->notApproved()->first()->update([
                    'status' => PhaseStatus::FEEDBACK,
                    'description' => $notes,
                ]);
                event(new ApprovalEvent($instance, RoleList::TJSL_STAFF, TriggerModuleName::FEEDBACK_REVISION));
                event(new ApprovalEvent($instance, RoleList::TJSL_COORDINATOR, TriggerModuleName::FEEDBACK_REVISION));
            });
        });
    }

    /**
     * Get status legal review by phase exists
     *
     * @param Pks $pks
     * @return string|null
     */
    public function getStatusByPhases(Pks $pks): string|null
    {
        $phase = $pks->phases()->notApproved()->first();
        if (!$phase) {
            return $pks->status;
        }

        if ($phase->role->name === PksRolePhase::TJSL_STAFF_BENEFICIARY) {
            return PksStatusEnum::PKS_APPROVAL;
        } elseif ($phase->role->name === PksRolePhase::DH_PIC) {
            return PksStatusEnum::PKS_UPLOAD_VERBAL;
        } elseif ($phase->role->name === PksRolePhase::TJSL_STAFF) {
            return PksStatusEnum::PKS_UPLOAD_FINAL;
        }

        return $pks->status;
    }

    /**
     * Proses upload final
     *
     * @param int $id
     * @param array $attrAttachments
     * @return void
     * @throws \Throwable
     */
    public function uploadFinal(int $id, array $attrAttachments): void
    {
        DB::transaction(function () use ($id, $attrAttachments) {
            return tap($this->pks->findOrFail($id), function ($instance) use ($attrAttachments) {
                $instance->update(['status' => PksStatusEnum::PKS_APPROVED]);
                $instance->attachmentFinals()->create($attrAttachments);
            });
        });
    }

    /**
     * Proses upload verbal
     *
     * @param int $id
     * @param array $attrAttachments
     * @return void
     * @throws \Throwable
     */
    public function uploadVerbal(int $id, array $attrAttachments): void
    {
        DB::transaction(function () use ($id, $attrAttachments) {
            return tap($this->pks->findOrFail($id), function ($instance) use ($attrAttachments) {
                $instance->update(['status' => $this->getStatusByPhases($instance)]);
                $instance->attachmentVerbals()->create($attrAttachments);
                $instance->approvals()->update([
                    'state' => ApprovalState::APPROVED,
                    'approved_by' => Auth::id(),
                ]);

                if ($phase = $instance->phases()->notApproved()->first()) {
                    $phase->update([
                        'status' => PhaseStatus::APPROVED,
                        'approved_by' => Auth::id(),
                    ]);
                    event(new ApprovalEvent($instance, $phase->role->name, TriggerModuleName::APPROVED_REJECTED));
                    event(new ApprovalEvent($instance, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVED_REJECTED));
                }
            });
        });
    }
}
