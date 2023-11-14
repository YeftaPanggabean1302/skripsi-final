<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\IAM\Services\RoleService;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Assessment;
use App\Events\ApprovalEvent;
use App\Shareds\BaseService;
use Barryvdh\DomPDF\Facade\PDF;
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
     * @param array $attrAttachment
     * @return Assessment
     * @throws \Throwable
     */
    public function createWithAttachment(array $attributes, array $attrProposals, array $attrAttachment): Assessment
    {
        return DB::transaction(function () use ($attributes, $attrProposals, $attrAttachment) {
            return tap($this->assessment->newModelInstance($attributes), function (Assessment $instance) use ($attrProposals, $attrAttachment) {
                $instance->save();

                activity()->disableLogging();
                $instance->proposal->update($attrProposals);

                activity()->enableLogging();
                activityLogCustom($instance->status === ProposalStatus::DRAFT, $instance->proposal, 'Proses assessment berhasil dibuat dengan status draft');
                activityLogCustom($instance->status === ProposalStatus::APPROVAL, $instance->proposal, 'Proses assessment berhasil dibuat dengan status persetujuan');

                $instance->attachments()->create($attrAttachment);

                if ($instance->status  === ProposalStatus::APPROVAL) {
                    $this->updateOrCreateApproval($instance->proposal_id);
                    event(new ApprovalEvent($instance, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVAL));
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
                activity()->disableLogging();
                $assessment->proposal->update($attrProposals);

                activity()->enableLogging();
                activityLogCustom($assessment->status === ProposalStatus::DRAFT, $assessment->proposal, 'Proses assessment berhasil diperbaharui dengan status draft', 'updated');
                activityLogCustom($assessment->status === ProposalStatus::APPROVAL, $assessment->proposal, 'Proses assessment berhasil diperbaharui dengan status persetujuan', 'updated');

                if (!empty($attrAttchment['upload_file'])) {
                    $assessment->attachments()->create($attrAttchment);
                }

                if ($assessment->status === ProposalStatus::APPROVAL) {
                    $this->updateOrCreateApproval($assessment->proposal_id);
                    event(new ApprovalEvent($assessment, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVAL));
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
            $assessment->update(['status' => ProposalStatus::UPLOAD_FINAL]);
            $assessment->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);
            activityLogCustom(true, $assessment->proposal, 'Proses assessment berhasil disetujui oleh ' . RoleList::TJSL_COORDINATOR, 'approved');
            event(new ApprovalEvent($assessment, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVED_REJECTED));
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
            return tap($assessment->update(['status' => ApprovalState::REJECTED]), function () use ($assessment, $attributes) {
                activity()->disableLogging();
                $assessment->proposal->update(['is_rejected' => true]);

                activity()->enableLogging();
                activityLogCustom($assessment->status === ProposalStatus::REJECTED, $assessment->proposal, 'Proses assessment yang diajukan ditolak', 'rejected');

                $assessment->approvals()->update([
                    'state' => ApprovalState::REJECTED,
                    'approved_by' => Auth::id(),
                ]);

                if ($attributes['is_generate']) {
                    $filename = $this->generateDocumentRejected($assessment, $attributes);
                    $assessment->approvals()->first()->attachment()->create([
                        'upload_file' => 'fsas/' . $filename,
                    ]);
                }
                event(new ApprovalEvent($assessment, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVED_REJECTED));
            });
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
            return tap($assessment->update(['status' => ApprovalState::FEEDBACK]), function () use ($assessment, $attributes) {
                activityLogCustom($assessment->status === ProposalStatus::FEEDBACK, $assessment->proposal, 'Proses assessment mendapatkan hasil revisi', 'feedback');
                $assessment->approvals()->update([
                    'state' => ApprovalState::FEEDBACK,
                    'approved_by' => Auth::id(),
                    'notes' => $attributes['notes'],
                ]);
                event(new ApprovalEvent($assessment, RoleList::TJSL_STAFF, TriggerModuleName::FEEDBACK_REVISION));
            });
        });
    }

    /**
     * Update revision data with attachment
     *
     * @param Assessment $assessment
     * @param array $attributes
     * @param array $attrProposals
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateRevisionWithAttachment(Assessment $assessment, array $attributes, array $attrProposals, array $attrAttchment): void
    {
        DB::transaction(function () use ($assessment, $attributes, $attrProposals, $attrAttchment) {
            return tap($assessment->update($attributes), function () use ($assessment, $attrProposals, $attrAttchment) {
                activity()->disableLogging();
                $assessment->proposal->update($attrProposals);

                activity()->enableLogging();
                activityLogCustom($assessment->status === ProposalStatus::APPROVAL, $assessment->proposal, 'Proses revisi assessment berhasil diperbaharui dengan status persetujuan', 'updated');

                if (!empty($attrAttchment['upload_file'])) {
                    $assessment->attachments()->create($attrAttchment);
                }

                if ($assessment->status === ProposalStatus::APPROVAL) {
                    $this->updateOrCreateApproval($assessment->proposal_id);
                    event(new ApprovalEvent($assessment, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVAL));
                }
            });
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
            return tap($assessment->update(['status' => ProposalStatus::DONE]), function () use ($assessment, $attributes) {
                activity()->disableLogging();
                $assessment->proposal->update(['phase' => ProposalPhaseType::DONE]);

                activity()->enableLogging();
                activityLogCustom($assessment->status === ProposalStatus::DONE, $assessment->proposal, 'Proses assessment final upload telah selesai', 'final upload');
                activityLogCustom($assessment->status === ProposalStatus::DONE, $assessment->proposal, 'Fase data proposal telah selesai', 'approved');

                if (!empty($attributes['upload_file'])) {
                    $assessment->attachments()->create($attributes);
                }
            });
        });
    }

    /**
     * Generate document rejected
     *
     * @param Assessment $assessment
     * @return string
     */
    public function generateDocumentRejected(Assessment $assessment, array $attributes): string
    {
        $filename = 'rejected_assessment_' . time() . '.pdf';
        PDF::loadView('proposal.pdf.rejected-document', [
            'rejected_number' => $attributes['rejected_number'],
            'stakeholder_proposer' => $assessment->proposal->stakeholder->proposer,
            'stakeholder_institution' => $assessment->proposal->stakeholder->institution,
            'stakeholder_address' => $assessment->proposal->stakeholder->address,
            'stakeholder_phone_number' => $assessment->proposal->stakeholder->phone1,
            'proposal_title' => $assessment->proposal->title,
            'proposal_date' => $assessment->proposal->created_at->translatedFormat('d F Y'),
        ])->save(storage_path('app/public/assessments/' . $filename));

        return $filename;
    }

    /**
     * Create new data with attachment with condition skip approval true or false
     *
     * @param array $attributes
     * @param array $attrProposals
     * @param array $attrAttachment
     * @return Assessment
     * @throws \Throwable
     */
    public function createWithSkipApproval(array $attributes, array $attrProposals, array $attrAttachment): Assessment
    {
        return DB::transaction(function () use ($attributes, $attrProposals, $attrAttachment) {
            return tap($this->assessment->newModelInstance($attributes), function (Assessment $instance) use ($attrProposals, $attrAttachment) {
                activity()->disableLogging();
                $instance->save();
                $instance->proposal->update([
                    ...$attrProposals,
                    'phase' => ProposalPhaseType::DONE
                ]);

                activity()->enableLogging();
                activityLogCustom($instance->status === ProposalStatus::DONE, $instance->proposal, 'Proses assessment final upload telah selesai', 'final upload');
                activityLogCustom($instance->status === ProposalStatus::DONE, $instance->proposal, 'Fase data proposal telah selesai', 'approved');

                if (!empty($attrAttachment['upload_file'])) {
                    $instance->attachments()->create($attrAttachment);
                }
            });
        });
    }
}
