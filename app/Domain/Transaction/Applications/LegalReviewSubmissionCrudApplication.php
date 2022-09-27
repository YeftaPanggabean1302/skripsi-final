<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Transaction\Enums\LegalReviewSubmissionStatus;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Domain\Transaction\Services\LegalReviewSubmissionService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class LegalReviewSubmissionCrudApplication
{
    public function __construct(
        private readonly LegalReviewSubmissionService $legalReviewSubmissionService,
    )
    {
    }

    /**
     * Get Data by ID
     *
     * @param int $id
     * @return Model|LegalReviewSubmission
     */
    public function find(int $id): Model | LegalReviewSubmission
    {
        return $this->legalReviewSubmissionService->findById($id);
    }

    /**
     * Fungsi ini untuk create data baru
     *
     * @param array $attributes
     * @return LegalReviewSubmission
     * @throws \Throwable
     */
    public function create(array $attributes): LegalReviewSubmission
    {
        $attributes = collect($attributes);

        return $this->legalReviewSubmissionService->createWithAttachment(
            $attributes->except('upload_file', 'pks_ids')->toArray(),
            $attributes->only('pks_ids')->flatten()->values()->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Fungsi ini untuk memperbaharui data berdasarkan ID
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(int $id, array $attributes): void
    {
        $attributes = collect($attributes);

        $this->legalReviewSubmissionService->updateWithAttachment(
            $id,
            $attributes->except('upload_file', 'pks_ids')->toArray(),
            $attributes->only('pks_ids')->flatten()->values()->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }
}
