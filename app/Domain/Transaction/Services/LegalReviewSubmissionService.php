<?php

namespace App\Domain\Transaction\Services;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\IAM\Models\User;
use App\Domain\IAM\Services\RoleService;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Transaction\Enums\LegalReviewSubmissionRolePhase;
use App\Domain\Transaction\Enums\LegalReviewSubmissionStatus;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Events\ApprovalEvent;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class LegalReviewSubmissionService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachmentSheets',
        'attachmentFinals',
        'legalReviewSubmissionPksUser',
        'approvals',
        'activities',
        'phases',
    ];

    public function __construct(
        private readonly LegalReviewSubmission $legalReviewSubmission,
        private readonly RoleService $roleService,
    ) {
        parent::__construct($legalReviewSubmission);
    }

    /**
     * Service ini berfungsi untuk menyimpan data baru dari attributes yang sudah di kirim
     *
     * @param array $attrLegalReviewSubmission
     * @param array $attrPivotIds
     * @param array $attrAttachment
     * @return LegalReviewSubmission
     * @throws \Throwable
     */
    public function createWithAttachment(array $attrLegalReviewSubmission, array $attrPivotIds, array $attrAttachment): LegalReviewSubmission
    {
        return DB::transaction(function () use ($attrLegalReviewSubmission, $attrPivotIds, $attrAttachment) {
            return tap($this->legalReviewSubmission->newModelInstance($attrLegalReviewSubmission), function ($instance) use ($attrPivotIds, $attrAttachment) {
                activity()->disableLogging();
                $instance->save();

                activity()->enableLogging();
                activityLogCustom($instance->status === LegalReviewSubmissionStatus::DRAFT, $instance, 'Data pengajuan telah dibuat dengan status draft');
                activityLogCustom($instance->status === LegalReviewSubmissionStatus::APPROVAL_LEGAL_REVIEW_REQUEST, $instance, 'Data pengajuan telah dibuat dengan status pengajuan persetujuan');

                if(!empty($attrPivotIds)) {
                    $instance->legalReviewSubmissionPksUser()->sync($attrPivotIds);
                }

                if (!empty($attrAttachment['upload_file'])) {
                    $instance->attachmentSheets()->create($attrAttachment);
                }

                if ($instance->status === LegalReviewSubmissionStatus::APPROVAL_LEGAL_REVIEW_REQUEST) {
                    $this->updateOrCreateApproval($instance);
                    $this->createPhases($instance);

                    if ($phase = $instance->phases()->notApproved()->first()) {
                        event(new ApprovalEvent($instance, $phase->role->name, TriggerModuleName::APPROVAL));
                    }
                }
            });
        });
    }

    /**
     * Service ini berfungsi untuk memperbaharui data berdasarkan ID dari attributes yang sudah di kirim
     *
     * @param int $id
     * @param array $attrLegalReviewSubmission
     * @param array $attrPivotIds
     * @param array $attrAttachment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(int $id, array $attrLegalReviewSubmission, array $attrPivotIds, array $attrAttachment, bool $isAutosave = false): void
    {
        DB::transaction(function () use ($id, $attrLegalReviewSubmission, $attrPivotIds, $attrAttachment, $isAutosave) {
            return tap($this->legalReviewSubmission->findOrFail($id), function ($instance) use ($attrLegalReviewSubmission, $attrPivotIds, $attrAttachment, $isAutosave) {
                requestLogTransaction('legal-review-submission-update', $attrLegalReviewSubmission, $instance->toArray());

                activity()->disableLogging();

                if($instance->status === LegalReviewSubmissionStatus::CREATED_LEGAL_REVIEW) {
                    $attrLegalReviewSubmission['status'] = LegalReviewSubmissionStatus::CREATED_LEGAL_REVIEW;
                }

                $instance->update($attrLegalReviewSubmission);

                if($instance->status !== LegalReviewSubmissionStatus::CREATED_LEGAL_REVIEW && !$isAutosave) {
                    activity()->enableLogging();
                    activityLogCustom($instance->status === LegalReviewSubmissionStatus::DRAFT, $instance, 'Data pengajuan legal review telah diperbaharui dengan status draft', 'updated');
                    activityLogCustom($instance->status === LegalReviewSubmissionStatus::APPROVAL_LEGAL_REVIEW_REQUEST, $instance, 'Data pengajuan legal review telah diperbaharui dengan status pengajuan persetujuan', 'updated');
                }

                $instance->legalReviewSubmissionPksUser()->sync($attrPivotIds);
                if (!empty($attrAttachment['upload_file'])) {
                    if($instance->status === LegalReviewSubmissionStatus::CREATED_LEGAL_REVIEW) {
                        $instance->attachmentFinals()->create($attrAttachment);
                    } else {
                        $instance->attachmentSheets()->create($attrAttachment);
                    }
                }

                if ($instance->status === LegalReviewSubmissionStatus::APPROVAL_LEGAL_REVIEW_REQUEST) {
                    $this->updateOrCreateApproval($instance);
                    if ($instance->phases()->count() < 1) {
                        $this->createPhases($instance);
                    }

                    if ($instance->status === LegalReviewSubmissionStatus::APPROVAL_LEGAL_REVIEW_REQUEST) {
                        $this->updateOrCreateApproval($instance);
                        if ($instance->phases()->count() < 1) {
                            $this->createPhases($instance);
                        }

                        if ($phase = $instance->phases()->notApproved()->first()) {
                            event(new ApprovalEvent($instance, $phase->role->name, TriggerModuleName::APPROVAL));
                        }
                    }
                }
            });
        });
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param LegalReviewSubmission $legalReviewSubmission
     * @return void
     */
    public function updateOrCreateApproval(LegalReviewSubmission $legalReviewSubmission): void
    {
        $legalReviewSubmission->approvals()->updateOrCreate([
            'state' => ApprovalState::FEEDBACK,
        ], [
            'state' => ApprovalState::PENDING,
            'created_by' => $legalReviewSubmission->created_by,
        ]);
    }

    /**
     * Fungsi ini untuk menyimpan data phase berdasarkan roles dengan status default PENDING
     *
     * @param LegalReviewSubmission $legalReviewSubmission
     * @return void
     */
    public function createPhases(LegalReviewSubmission $legalReviewSubmission): void
    {
        $legalReviewSubmission->phases()->createMany(
            collect(LegalReviewSubmissionRolePhase::getValues())->map(function ($role) {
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
     * @param LegalReviewSubmission $legalReviewSubmission
     * @return void
     * @throws \Throwable
     */
    public function approved(LegalReviewSubmission $legalReviewSubmission): void
    {
        DB::transaction(function () use ($legalReviewSubmission) {
            activity()->disableLogging();

            return tap($legalReviewSubmission->update([
                'status' => $this->getStatusByPhases($legalReviewSubmission)
            ]), function () use ($legalReviewSubmission) {
                $legalReviewSubmission->approvals()->update([
                    'state' => ApprovalState::APPROVED,
                    'approved_by' => Auth::id(),
                ]);

                if ($phase = $legalReviewSubmission->phases()->notApproved()->first()) {
                    $phase->update([
                        'status' => PhaseStatus::APPROVED,
                        'approved_by' => Auth::id(),
                    ]);
                    event(new ApprovalEvent($legalReviewSubmission, $phase->role->name, TriggerModuleName::APPROVED_REJECTED));

                    activity()->enableLogging();
                    activityLogCustom(true, $legalReviewSubmission, 'Data pengajuan legal review telah disetujui oleh ' . $phase->role->name, 'agreement');
                }
            });
        });
    }

    /**
     * Fungsi ini untuk melakukan pengajuan di feedback agar di perbaiki pengajuannya
     *
     * @param LegalReviewSubmission $legalReviewSubmission
     * @param string $notes
     * @return void
     * @throws \Throwable
     */
    public function feedback(LegalReviewSubmission $legalReviewSubmission, string $notes): void
    {
        DB::transaction(function () use ($legalReviewSubmission, $notes) {
            activity()->disableLogging();

            return tap($legalReviewSubmission->update([
                'status' => LegalReviewSubmissionStatus::FEEDBACK_LEGAL_REVIEW_REQUEST
            ]), function () use ($legalReviewSubmission, $notes) {
                $legalReviewSubmission->approvals()->update([
                    'state' => ApprovalState::FEEDBACK,
                    'approved_by' => Auth::id(),
                    'notes' => $notes,
                ]);

                if ($phase = $legalReviewSubmission->phases()->notApproved()->first()) {
                    $phase->update([
                        'status' => PhaseStatus::FEEDBACK,
                        'description' => $notes,
                    ]);

                    activity()->enableLogging();
                    activityLogCustom(true, $legalReviewSubmission, 'Data pengajuan legal review diberi masukan oleh ' . $phase->role->name, 'feedback');
                }

                event(new ApprovalEvent($legalReviewSubmission, RoleList::TJSL_STAFF, TriggerModuleName::FEEDBACK_REVISION));
            });
        });
    }

    /**
     * Get status legal review submission by phase exists
     *
     * @param LegalReviewSubmission $legalReviewSubmission
     * @return string|null
     */
    public function getStatusByPhases(LegalReviewSubmission $legalReviewSubmission): string|null
    {
        $phase = $legalReviewSubmission->phases()->notApproved()->first();
        if (!$phase) {
            return $legalReviewSubmission->status;
        }

        if ($phase->role->name === LegalReviewSubmissionRolePhase::DH_TEAM_LEADER) {
            return LegalReviewSubmissionStatus::ADD_PIC_DH;
        }

        return $legalReviewSubmission->status;
    }

    /**
     * Submited PIC DH per Draft PKS
     *
     * @param Model|LegalReviewSubmission $legalReviewSubmission
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function submitPicDh(Model|LegalReviewSubmission $legalReviewSubmission, array $attributes): void
    {
        DB::transaction(function () use ($legalReviewSubmission, $attributes) {
            activity()->disableLogging();

            return tap($legalReviewSubmission->update([
                'status' => LegalReviewSubmissionStatus::UPLOAD_FINAL_LEGAL_REVIEW_REQUEST
            ]), function () use ($legalReviewSubmission, $attributes) {
                foreach ($attributes['pic_dh_ids'] as $attribute) {
                    $user = User::find($attribute['user_id']);
                    $legalReviewSubmission->legalReviewSubmissionPksUser()->updateExistingPivot($attribute['pks_id'], [
                        'user_id' => $user->id,
                    ]);

                    activity()->enableLogging();
                    event(new ApprovalEvent($user, RoleList::DH_PIC, TriggerModuleName::SEND_TO_PIC_DH));
                }
                activityLogCustom(true, $legalReviewSubmission, 'Data pengajuan legal review telah diberikan ke PIC DH', 'agreement');
            });
        });
    }

    /**
     * Get data by status
     *
     * @param string $status
     * @return Builder|LegalReviewSubmission
     */
    public function byStatus(string $status): Builder|LegalReviewSubmission
    {
        return $this->legalReviewSubmission->byStatus($status);
    }

    /**
     * Submited final upload in legal review submission
     *
     * @param Model|LegalReviewSubmission $legalReviewSubmission
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function uploadFinal(Model|LegalReviewSubmission $legalReviewSubmission, array $attributes): void
    {
        DB::transaction(function () use ($legalReviewSubmission, $attributes) {
            activity()->disableLogging();

            return tap($legalReviewSubmission->update([
                    'status' => LegalReviewSubmissionStatus::CREATED_LEGAL_REVIEW
                ]), function () use ($legalReviewSubmission, $attributes) {
                    activity()->enableLogging();
                    activityLogCustom(true, $legalReviewSubmission, 'Data pengajuan legal review telah malakukan final upload', 'uploaded');

                    $legalReviewSubmission->attachmentFinals()->create($attributes);
                });
        });
    }
}
