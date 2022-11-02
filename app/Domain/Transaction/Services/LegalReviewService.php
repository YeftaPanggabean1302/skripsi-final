<?php

namespace App\Domain\Transaction\Services;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\IAM\Services\RoleService;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Transaction\Enums\LegalReviewRolePhase;
use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Models\LegalReview;
use App\Events\ApprovalEvent;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class LegalReviewService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'legalReviewSubmission',
        'pks',
        'attachmentSheets',
        'attachmentFinals',
        'approvals',
        'phases',
        'activities',
    ];

    public function __construct(
        private readonly LegalReview $legalReview,
        private readonly RoleService $roleService,
    )
    {
        parent::__construct($this->legalReview);
    }

    /**
     * Service ini berfungsi untuk menyimpan data baru dari attributes yang sudah di kirim
     *
     * @param array $attrLegalReviews
     * @param array $attrAttachment
     * @return LegalReview
     * @throws \Throwable
     */
    public function createWithAttachment(array $attrLegalReviews, array $attrAttachment): LegalReview
    {
        return DB::transaction(function () use ($attrLegalReviews, $attrAttachment) {
            return tap($this->legalReview->newModelInstance($attrLegalReviews), function ($instance) use ($attrAttachment) {
                $instance->save();
                $instance->attachmentSheets()->create($attrAttachment);

                if ($instance->status === LegalReviewStatus::APPROVAL_LEGAL_REVIEW) {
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
     * @param array $attrLegalReviews
     * @param array $attrAttachment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(int $id, array $attrLegalReviews, array $attrAttachment): void
    {
        DB::transaction(function () use ($id, $attrLegalReviews, $attrAttachment) {
            return tap($this->legalReview->findOrFail($id), function ($instance) use ($attrLegalReviews, $attrAttachment) {
                $instance->update($attrLegalReviews);
                if (!empty($attrAttachment['upload_file'])) {
                    $instance->attachmentSheets()->create($attrAttachment);
                }

                if ($instance->status === LegalReviewStatus::APPROVAL_LEGAL_REVIEW) {
                    $this->updateOrCreateApproval($instance);
                    if ($instance->phases()->count() < 1) {
                        $this->createPhases($instance);
                    }

                    if ($phase = $instance->phases()->notApproved()->first()) {
                        event(new ApprovalEvent($instance, $phase->role->name, TriggerModuleName::APPROVAL));
                    }
                }
            });
        });
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param LegalReview $legalReview
     * @return void
     */
    public function updateOrCreateApproval(LegalReview $legalReview): void
    {
        $legalReview->approvals()->updateOrCreate([
            'state' => ApprovalState::FEEDBACK,
        ], [
            'state' => ApprovalState::PENDING,
            'created_by' => $legalReview->created_by,
        ]);
    }

    /**
     * Fungsi ini untuk menyimpan data phase berdasarkan roles dengan status default PENDING
     *
     * @param LegalReview $legalReview
     * @return void
     */
    public function createPhases(LegalReview $legalReview): void
    {
        $legalReview->phases()->createMany(
            collect(LegalReviewRolePhase::getValues())->map(function ($role) {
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
     * @param LegalReview $legalReview
     * @return void
     * @throws \Throwable
     */
    public function approved(LegalReview $legalReview): void
    {
        DB::transaction(function () use ($legalReview) {
            return tap($legalReview, function ($instance) {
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
                }
            });
        });
    }

    /**
     * Fungsi ini untuk melakukan pengajuan di feedback agar di perbaiki pengajuannya
     *
     * @param LegalReview $legalReview
     * @param string $notes
     * @return void
     * @throws \Throwable
     */
    public function feedback(LegalReview $legalReview, string $notes): void
    {
        DB::transaction(function () use ($legalReview, $notes) {
            return tap($legalReview, function ($instance) use ($notes) {
                $instance->update(['status' => LegalReviewStatus::FEEDBACK_LEGAL_REVIEW]);
                $instance->approvals()->update([
                    'state' => ApprovalState::FEEDBACK,
                    'approved_by' => Auth::id(),
                    'notes' => $notes,
                ]);

                if ($phase = $instance->phases()->notApproved()->first()) {
                    $phase->update([
                        'status' => PhaseStatus::FEEDBACK,
                        'description' => $notes,
                    ]);
                }

                event(new ApprovalEvent($instance, RoleList::DH_PIC, TriggerModuleName::FEEDBACK_REVISION));
            });
        });
    }

    /**
     * Get status legal review by phase exists
     *
     * @param LegalReview $legalReview
     * @return string|null
     */
    public function getStatusByPhases(LegalReview $legalReview): string|null
    {
        $phase = $legalReview->phases()->notApproved()->first();
        if (!$phase) return $legalReview->status;

        if ($phase->role->name === LegalReviewRolePhase::DH_DIVISION_HEAD) {
            return LegalReviewStatus::LEGAL_REVIEW_APPROVED_FROM_KADIV_DH;
        } elseif ($phase->role->name === LegalReviewRolePhase::TJSL_STAFF) {
            return LegalReviewStatus::LEGAL_REVIEW_APPROVED_FROM_RECEIVER;
        }

        return $legalReview->status;
    }

    /**
     * Submited final upload in legal review
     *
     * @param Model|LegalReview $legalReview
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function uploadFinal(Model|LegalReview $legalReview, array $attributes): void
    {
        DB::transaction(function () use ($legalReview, $attributes) {
            return tap($legalReview->update([
                'status' => LegalReviewStatus::PROCESS_UPDATE_PKS
            ]), function () use ($legalReview, $attributes) {
                $legalReview->attachmentFinals()->create($attributes);
                $legalReview->pks()->update(['status' => LegalReviewStatus::PROCESS_UPDATE_PKS]);
            });
        });
    }
}
