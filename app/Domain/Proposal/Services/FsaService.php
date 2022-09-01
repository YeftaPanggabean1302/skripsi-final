<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Fsa;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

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
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function createWithAttachment(array $attrFsa, array $attrAttchment): void
    {
        DB::transaction(function () use ($attrFsa, $attrAttchment) {
            $this->fsa->fill($attrFsa)->saveOrFail();
            $this->fsa->attachments()->create($attrAttchment);
        });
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
            $fsa->fill($attrFsa)->updateOrFail();

            if (count($attrAttchment) > 0) {
                $fsa->attachments()->create($attrAttchment);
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
     * Fungsi ini untuk update data yang di setujui
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function approved(int $id): void
    {
        DB::transaction(function () use ($id) {
            $fsa = $this->fsa->findOrFail($id);

            $fsa->update(['status' => ProposalStatus::DONE]);

            $fsa->proposal->update([
                'phase' => $fsa->proposal->need_a_survey
                    ? ProposalPhaseType::SURVEY
                    : ProposalPhaseType::ASSESSMENT,
            ]);

            $fsa->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            return $fsa;
        });
    }

    /**
     * Fungsi ini untuk update data yang di tolak
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function rejected(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {
            $fsa = $this->fsa->findOrFail($id);

            $fsa->update(['status' => ApprovalState::REJECTED]);

            $fsa->proposal->update(['is_rejected' => true]);

            $fsa->approvals()->update([
                'state' => ApprovalState::REJECTED,
                'approved_by' => Auth::id(),
            ]);

            $fsa->approvals()->attachment()->create(collect($attributes)->only('upload_file')->toArray());

            return $fsa;
        });
    }
}
