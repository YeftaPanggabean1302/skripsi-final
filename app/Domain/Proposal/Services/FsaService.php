<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\DB;
use App\Domain\Proposal\Models\Fsa;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Events\ApprovalEvent;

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
     * Update data with attachment
     *
     * @param Fsa $fsa
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Fsa $fsa, array $attrAttchment): void
    {
        DB::transaction(function () use ($fsa, $attrAttchment) {
            if (!empty($attrAttchment['upload_file'])) {
                $fsa->attachments()->create($attrAttchment);
                activityLogCustom($fsa->status === ProposalStatus::DONE, $fsa->proposal, 'Proses FSA berhasil diperbaharui', 'updated');
                event(new ApprovalEvent($fsa, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVED_REJECTED));
            }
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

                event(new ApprovalEvent($instance, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVED_REJECTED));
            });
        });
    }
}
