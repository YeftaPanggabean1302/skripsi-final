<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Services\AssessmentService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class AssessmentApplication
{
    public function __construct(
        private readonly TemplateFormService $templateFormService,
        private readonly AssessmentService $assessmentService
    )
    {
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama ASSESSMENT
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::ASSESSMENT);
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

        $this->assessmentService->createWithAttachment(
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Get data by ID
     *
     * @param int $id
     * @return Model|Assessment
     */
    public function find(int $id): Model|Assessment
    {
        return $this->assessmentService->findById($id);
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

        $this->assessmentService->updateWithAttachment(
            $this->find($id),
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param int $proposal_id
     * @param bool $is_update
     * @return void
     */
    public function updateOrCreateApproval(int $proposal_id, bool $is_update = false): void
    {
        $assessment = $this->assessmentService->findByProposalId($proposal_id);

        if ($is_update) {
            $assessment->approvals()->where('state', ApprovalState::FEEDBACK)
                ->first()
                ->update([
                    'state' => ApprovalState::PENDING,
                ]);
        } else {
            $assessment->approvals()->create([
                'state' => ApprovalState::PENDING,
                'created_by' => $assessment->created_by,
            ]);
        }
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
            $assessment = $this->find($id);

            $assessment->update(['status' => ProposalStatus::UPLOAD]);

            $assessment->proposal->update(['phase' => ProposalPhaseType::UPLOAD_FINAL]);

            $assessment->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            return $assessment;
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
            $assessment = $this->find($id);

            $assessment->update(['status' => ApprovalState::REJECTED]);

            $assessment->proposal->update(['is_rejected' => true]);

            $assessment->approvals()->update([
                'state' => ApprovalState::REJECTED,
                'approved_by' => Auth::id(),
            ]);

            $assessment->approvals()->first()->attachment()->create(collect($attributes)->only('upload_file')->toArray());

            return $assessment;
        });
    }

    /**
     * Fungsi ini untuk menjalankan perintah bahwa data ini di proses ulang dalam bentuk revisi
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function feedback(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {
            $assessment = $this->find($id);

            $assessment->update(['status' => ApprovalState::FEEDBACK]);

            $assessment->approvals()->update([
                'state' => ApprovalState::FEEDBACK,
                'approved_by' => Auth::id(),
                'notes' => $attributes['notes'],
            ]);

            return $assessment;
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
            $assessment = $this->find($id);

            $assessment->update(['status' => ProposalStatus::DONE]);

            $assessment->proposal->update(['phase' => ProposalPhaseType::DONE]);

            if (!empty($attributes['upload_file'])) {
                $assessment->attachments()->create($attributes);
            }

            return $assessment;
        });
    }
}
