<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Enums\LegalReviewSubmissionStatus;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Domain\Transaction\Services\LegalReviewSubmissionService;
use App\Http\Requests\Transaction\LegalReviewSubmission\FormCreateAutosaveRequest;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class LegalReviewSubmissionCrudApplication
{
    public function __construct(
        private readonly LegalReviewSubmissionService $legalReviewSubmissionService,
    ) {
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

    public function createOrUpdateAutosave(FormCreateAutosaveRequest $request): LegalReviewSubmission
    {
        $id = $request->input('id');

        if(!empty($id)) {
            $this->update($id, $request->validated());
            return $this->find($id);
        }

        return $this->create($request->validated());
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

    /**
     * Query data by status
     *
     * @return Builder|LegalReviewSubmission
     */
    public function queryDataByStatusDone(): Builder|LegalReviewSubmission
    {
        return $this->legalReviewSubmissionService->byStatus(LegalReviewSubmissionStatus::CREATED_LEGAL_REVIEW);
    }

    /**
     * Query data by User ID login
     *
     * @return Builder|LegalReviewSubmission
     */
    public function queryDataByUserId(bool $is_create = false): Builder|LegalReviewSubmission
    {
        return $this->queryDataByStatusDone()
            ->with(['legalReviews' => function ($query) {
                $query->whereIn('status', [LegalReviewStatus::DRAFT, LegalReviewStatus::PROCESS_UPDATE_PKS]);
            }])
            ->when($is_create, fn ($query) => $query->doesntHave('legalReviews'))
            ->whereHas('legalReviewSubmissionPksUser', fn ($query) => $query->where('user_id', Auth::id()));
    }

    /**
     * Action delete data by ID
     *
     * @param integer $id
     * @return void
     * @throws \Throwable
     */
    public function delete(int $id): void
    {
        $this->legalReviewSubmissionService->delete($id);
    }
}
