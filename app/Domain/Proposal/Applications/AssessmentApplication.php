<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Common\Enums\PhaseStatus;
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
        $attachment = $templateForm->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
    }

    /**
     * Create new data from request
     *
     * @param array $attributes
     * @return Assessment
     * @throws \Throwable
     */
    public function create(array $attributes): Assessment
    {
        $attributes = collect($attributes);

        return $this->assessmentService->createWithAttachment(
            $attributes->except('upload_file', 'approved_budget')->toArray(),
            $attributes->only('approved_budget')->toArray(),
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
            $attributes->except('upload_file', 'approved_budget')->toArray(),
            $attributes->only('approved_budget')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Fungsi ini untuk membuat data approval baru
     *
     * @param int $proposal_id
     * @return void
     */
    public function updateOrCreateApproval(int $proposal_id): void
    {
        $assessment = $this->assessmentService->findByProposalId($proposal_id);
        $assessment->approvals()->updateOrCreate([
            'state' => ApprovalState::FEEDBACK,
        ], [
            'state' => ApprovalState::PENDING,
            'created_by' => $assessment->created_by,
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
            $assessment = $this->find($id);
            if ($assessment->phases()->notApproved()->count() <= 1) {
                $assessment->update(['status' => ProposalStatus::UPLOAD_FINAL]);
            }
            $assessment->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);
            $assessment->phases()->notApproved()->first()?->update(['status' => PhaseStatus::APPROVED]);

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
            $assessment->phases()->notApproved()->first()->update([
                'status' => PhaseStatus::FEEDBACK,
                'description' => $attributes['notes'],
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
