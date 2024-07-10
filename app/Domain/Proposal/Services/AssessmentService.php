<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Database\Eloquent\Model;
use App\Domain\IAM\Services\RoleService;
use Illuminate\Database\Eloquent\Builder;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Events\ApprovalEvent;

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
     * Update data with attachment
     *
     * @param Assessment $assessment
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Assessment $assessment, array $attrAttchment): void
    {
        DB::transaction(function () use ($assessment, $attrAttchment) {
            if (!empty($attrAttchment['upload_file'])) {
                $assessment->attachments()->create($attrAttchment);
                activityLogCustom($assessment->status === ProposalStatus::DONE, $assessment->proposal, 'Proses assessment berhasil diperbaharui', 'updated');
                event(new ApprovalEvent($assessment, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVED_REJECTED));
            }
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
     * Generate document rejected
     *
     * @param Assessment $assessment
     * @return string
     */
    public function generateDocumentRejected(Assessment $assessment, array $attributes): string
    {
        $filename = 'rejected_assessment_' . time() . '.pdf';

        // create folder `assessments` if not exists
        File::ensureDirectoryExists(storage_path('app/public/assessments'));

        Pdf::loadView('proposal.pdf.rejected-document', [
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
            return tap($this->assessment->newModelInstance([
                'handover_type' => $attributes['handover_type'],
                'stage_percentage' => isset($attributes['stage_percentage']) ? $attributes['stage_percentage'] : null,
                'status' => $attributes['status'],
                'proposal_id' => $attributes['proposal_id'],
            ]), function (Assessment $instance) use ($attributes, $attrProposals, $attrAttachment) {
                // proses simpan ke assessment
                activity()->disableLogging();
                $instance->save();
                activity()->enableLogging();

                // proses simpan attachment
                $instance->attachments()->create($attrAttachment);

                if ($instance->status === ProposalStatus::DONE) {
                    // proses update proposal setelah step fsa
                    activity()->disableLogging();
                    $instance->proposal->update([
                        ...$attrProposals,
                        'phase' => ProposalPhaseType::DONE
                    ]);

                    $instance->approvals()->create([
                        'state' => ApprovalState::APPROVED,
                        'approved_by' => Auth::id(),
                        'created_by' => Auth::id(),
                    ]);
                    activity()->enableLogging();

                    // proses create log & approval is approved
                    activityLogCustom($instance->status === ProposalStatus::DONE, $instance->proposal, 'Proses assessment telah diterima', 'approved');
                } else {
                    // proses update proposal setelah step assessment
                    activity()->disableLogging();
                    $instance->proposal->update([
                        ...$attrProposals,
                        'is_rejected' => true
                    ]);
                    $instance->approvals()->create([
                        'state' => ApprovalState::REJECTED,
                        'approved_by' => Auth::id(),
                        'created_by' => Auth::id(),
                    ]);
                    activity()->enableLogging();

                    // proses generate dokumen yang di tolak
                    if ($attributes['with_rejected_document']) {
                        $filename = $this->generateDocumentRejected($instance, $attributes);
                        $instance->approvals()->first()->attachment()->create([
                            'upload_file' => 'assessments/' . $filename,
                        ]);
                    }

                    // proses create log & approval is rejected
                    activityLogCustom($instance->status === ProposalStatus::REJECTED, $instance->proposal, 'Proses assessment telah ditolak', 'rejected');
                }

                event(new ApprovalEvent($instance, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVED_REJECTED));
            });
        });
    }
}
