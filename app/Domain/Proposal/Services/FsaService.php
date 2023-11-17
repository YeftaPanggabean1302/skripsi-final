<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use App\Events\ApprovalEvent;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Domain\IAM\Enums\RoleList;
use Illuminate\Support\Facades\DB;
use App\Domain\Proposal\Models\Fsa;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Notification\Enums\TriggerModuleName;

class FsaService extends BaseService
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

    public function __construct(public readonly Fsa $fsa)
    {
        parent::__construct($fsa);
    }

    /**
     * Create new data with attachment
     *
     * @param array $attrFsa
     * @param array $attrAttachment
     * @return Fsa
     * @throws \Throwable
     */
    public function createWithAttachment(array $attrFsa, array $attrAttachment): Fsa
    {
        return DB::transaction(function () use ($attrFsa, $attrAttachment) {
            return tap($this->fsa->newModelInstance($attrFsa), function (Fsa $instance) use ($attrAttachment) {
                $instance->save();

                activityLogCustom($instance->status === ProposalStatus::DRAFT, $instance->proposal, 'Proses FSA berhasil dibuat dengan status draft');
                activityLogCustom($instance->status === ProposalStatus::APPROVAL, $instance->proposal, 'Proses FSA berhasil dibuat dengan status persetujuan');

                $instance->attachments()->create($attrAttachment);

                if ($instance->status === ProposalStatus::APPROVAL) {
                    $this->createNewApproval($instance->proposal_id);
                    event(new ApprovalEvent($instance, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVAL));
                }
            });
        });
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param int $proposal_id
     * @return void
     */
    public function createNewApproval(int $proposal_id): void
    {
        $fsa = $this->findByProposalId($proposal_id);
        $fsa->approvals()->create([
            'state' => ApprovalState::PENDING,
            'created_by' => $fsa->created_by,
        ]);
    }

    /**
     * Update data with attachment
     *
     * @param Fsa $fsa
     * @param array $attrFsa
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Fsa $fsa, array $attrFsa, array $attrAttchment): void
    {
        DB::transaction(function () use ($fsa, $attrFsa, $attrAttchment) {
            return tap($fsa->update($attrFsa), function () use ($fsa, $attrAttchment) {
                activityLogCustom($fsa->status === ProposalStatus::DRAFT, $fsa->proposal, 'Proses FSA berhasil diperbaharui dengan status draft', 'updated');
                activityLogCustom($fsa->status === ProposalStatus::APPROVAL, $fsa->proposal, 'Proses FSA berhasil diperbaharui dengan status persetujuan', 'updated');

                if (!empty($attributes['upload_file'])) {
                    $fsa->attachments()->create($attrAttchment);
                }

                if ($fsa->status == ProposalStatus::APPROVAL) {
                    $this->createNewApproval($fsa->proposal_id);
                    event(new ApprovalEvent($fsa, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVAL));
                }
            });
        });
    }

    /**
     * Fungsi ini untuk mencari data berdasarkan proposal_id
     *
     * @param int $proposal_id
     * @return Model|Builder|Fsa
     */
    public function findByProposalId(int $proposal_id): Model|Builder|Fsa
    {
        return $this->fsa->where('proposal_id', $proposal_id)->firstOrFail();
    }

    /**
     * Fungsi ini untuk melakukan approved
     *
     * @param Fsa $fsa
     * @return void
     * @throws \Throwable
     */
    public function approved(Fsa $fsa): void
    {
        DB::transaction(function () use ($fsa) {
            return tap($fsa->update(['status' => ProposalStatus::UPLOAD_FINAL]), function () use ($fsa) {
                activityLogCustom($fsa->status === ProposalStatus::UPLOAD_FINAL, $fsa->proposal, 'Proses FSA berhasil disetujui', 'approved');
                $fsa->approvals()->update([
                    'state' => ApprovalState::APPROVED,
                    'approved_by' => Auth::id(),
                ]);
                event(new ApprovalEvent($fsa, RoleList::TJSL_STAFF, TriggerModuleName::APPROVED_REJECTED));
            });
        });
    }

    /**
     * Fungsi ini untuk melakukan rejected
     *
     * @param Fsa $fsa
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function rejected(Fsa $fsa, array $attributes): void
    {
        DB::transaction(function () use ($fsa, $attributes) {
            return tap($fsa->update(['status' => ApprovalState::REJECTED]), function () use ($fsa, $attributes) {
                activity()->disableLogging();
                $fsa->proposal->update(['is_rejected' => true]);

                activity()->enableLogging();
                activityLogCustom($fsa->status === ProposalStatus::REJECTED, $fsa->proposal, 'Proses FSA yang diajukan ditolak', 'rejected');

                $fsa->approvals()->update([
                    'state' => ApprovalState::REJECTED,
                    'approved_by' => Auth::id(),
                ]);

                if ($attributes['is_generate']) {
                    $filename = $this->generateDocumentRejected($fsa, $attributes);
                    $fsa->approvals()->first()->attachment()->create([
                        'upload_file' => 'fsas/' . $filename,
                    ]);
                }
                event(new ApprovalEvent($fsa, RoleList::TJSL_STAFF, TriggerModuleName::APPROVED_REJECTED));
            });
        });
    }

    /**
     * Fungsi ini untuk melakukan upload final
     *
     * @param Fsa $fsa
     * @param array $attrAttachment
     * @return void
     * @throws \Throwable
     */
    public function finalUpload(Fsa $fsa, array $attrAttachment): void
    {
        DB::transaction(function () use ($fsa, $attrAttachment) {
            return tap($fsa->update(['status' => ProposalStatus::DONE]), function () use ($fsa, $attrAttachment) {
                activity()->disableLogging();
                $fsa->proposal->update([
                    'phase' => $fsa->proposal->need_a_survey
                        ? ProposalPhaseType::SURVEY
                        : ProposalPhaseType::ASSESSMENT
                ]);

                activity()->enableLogging();
                activityLogCustom($fsa->status === ProposalStatus::DONE, $fsa->proposal, 'Proses FSA final upload telah selesai', 'final upload');

                if (!empty($attrAttachment['upload_file'])) {
                    $fsa->attachments()->create($attrAttachment);
                }
            });
        });
    }

    /**
     * Generate document rejected
     *
     * @param Fsa $fsa
     * @return string
     */
    public function generateDocumentRejected(Fsa $fsa, array $attributes): string
    {
        $filename = 'rejected_fsa_' . time() . '.pdf';

        // create folder `fsas` if not exists
        File::ensureDirectoryExists(storage_path('app/public/fsas'));

        Pdf::loadView('proposal.pdf.rejected-document', [
            'rejected_number' => $attributes['rejected_number'],
            'stakeholder_proposer' => $fsa->proposal->stakeholder->proposer,
            'stakeholder_institution' => $fsa->proposal->stakeholder->institution,
            'stakeholder_address' => $fsa->proposal->stakeholder->address,
            'stakeholder_phone_number' => $fsa->proposal->stakeholder->phone1,
            'proposal_title' => $fsa->proposal->title,
            'proposal_date' => $fsa->proposal->created_at->translatedFormat('d F Y'),
        ])->save(storage_path('app/public/fsas/' . $filename));

        return $filename;
    }

    /**
     * Create new data with attachment and skip approval
     *
     * @param array $attrFsa
     * @param array $attrAttachment
     * @return Fsa
     * @throws \Throwable
     */
    public function createSkipApproval(array $attrFsa, array $attrAttachment): Fsa
    {
        return DB::transaction(function () use ($attrFsa, $attrAttachment) {
            return tap($this->fsa->newModelInstance([
                'condition' => $attrFsa['condition'],
                'status' => $attrFsa['status'],
                'proposal_id' => $attrFsa['proposal_id'],
            ]), function (Fsa $instance) use ($attrFsa, $attrAttachment) {
                // proses simpan ke fsa
                activity()->disableLogging();
                $instance->save();
                activity()->enableLogging();

                // proses simpan attachment
                $instance->attachments()->create($attrAttachment);

                if ($instance->status === ProposalStatus::DONE) {
                    // proses update proposal setelah step fsa
                    activity()->disableLogging();
                    $instance->proposal->update([
                        'phase' => $instance->proposal->need_a_survey
                            ? ProposalPhaseType::SURVEY
                            : ProposalPhaseType::ASSESSMENT
                    ]);

                    $instance->approvals()->create([
                        'state' => ApprovalState::APPROVED,
                        'approved_by' => Auth::id(),
                        'created_by' => Auth::id(),
                    ]);
                    activity()->enableLogging();

                    // proses create log & approval is approved
                    activityLogCustom($instance->status === ProposalStatus::DONE, $instance->proposal, 'Proses FSA telah diterima', 'approved');
                } else {
                    // proses update proposal setelah step fsa
                    activity()->disableLogging();
                    $instance->proposal->update(['is_rejected' => true]);
                    $instance->approvals()->create([
                        'state' => ApprovalState::REJECTED,
                        'approved_by' => Auth::id(),
                        'created_by' => Auth::id(),
                    ]);
                    activity()->enableLogging();

                    // proses generate dokumen yang di tolak
                    if ($attrFsa['with_rejected_document']) {
                        $filename = $this->generateDocumentRejected($instance, $attrFsa);
                        $instance->approvals()->first()->attachment()->create([
                            'upload_file' => 'fsas/' . $filename,
                        ]);
                    }

                    // proses create log & approval is rejected
                    activityLogCustom($instance->status === ProposalStatus::REJECTED, $instance->proposal, 'Proses FSA telah ditolak', 'rejected');
                }
            });
        });
    }
}
