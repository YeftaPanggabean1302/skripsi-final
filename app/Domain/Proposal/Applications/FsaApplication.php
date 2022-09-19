<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Services\FsaService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class FsaApplication
{
    public function __construct(
        private readonly TemplateFormService $templateFormService,
        private readonly FsaService $fsaService,
    )
    {
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama FSA
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::FSA);
        $attachment = $templateForm->attachments->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
    }

    /**
     * Create new data from request
     *
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function create(array $attributes): void
    {
        $attributes = collect($attributes);

        $this->fsaService->createWithAttachment(
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Get data by ID
     *
     * @param int $id
     * @return Model|Fsa
     */
    public function find(int $id): Model|Fsa
    {
        return $this->fsaService->findById($id);
    }

    /**
     * Update data from request
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(int $id, array $attributes): void
    {
        $attributes = collect($attributes);

        $this->fsaService->updateWithAttachment(
            $this->find($id),
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param int $proposal_id
     * @return void
     */
    public function createNewApproval(int $proposal_id): void
    {
        $fsa = $this->fsaService->findByProposalId($proposal_id);
        $fsa->approvals()->create([
            'state' => ApprovalState::PENDING,
            'created_by' => $fsa->created_by,
        ]);
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di setujui
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function approved(int $id): void
    {
        DB::transaction(function () use ($id) {
            $fsa = $this->find($id);

            $fsa->update(['status' => ProposalStatus::UPLOAD]);

            $fsa->proposal->update(['phase' => ProposalPhaseType::UPLOAD_FINAL]);

            $fsa->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            return $fsa;
        });
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di tolak
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function rejected(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {
            $fsa = $this->find($id);

            $fsa->update(['status' => ApprovalState::REJECTED]);

            $fsa->proposal->update(['is_rejected' => true]);

            $fsa->approvals()->update([
                'state' => ApprovalState::REJECTED,
                'approved_by' => Auth::id(),
            ]);

            $fsa->approvals()->first()->attachment()->create(collect($attributes)->only('upload_file')->toArray());

            return $fsa;
        });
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
            $fsa = $this->find($id);

            $fsa->update(['status' => ProposalStatus::DONE]);

            $fsa->proposal->update(['phase' => $fsa->proposal->need_a_survey ? ProposalPhaseType::SURVEY : ProposalPhaseType::ASSESSMENT]);

            if (!empty($attributes['upload_file'])) {
                $fsa->attachments()->create($attributes);
            }

            return $fsa;
        });
    }
}
