<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\LegalReview;
use App\Domain\Transaction\Services\LegalReviewService;
use App\Http\Requests\Transaction\LegalReview\FormCreateAutosaveRequest;
use Illuminate\Database\Eloquent\Model;

class LegalReviewCrudApplication
{
    public function __construct(
        private readonly LegalReviewService $legalReviewService,
    )
    {
    }

    /**
     * Get single data target by ID
     *
     * @param int $id
     * @return Model|LegalReview
     */
    public function find(int $id): Model | LegalReview
    {
        return $this->legalReviewService->findById($id);
    }

    /**
     * Fungsi ini untuk create data baru
     *
     * @param array $attributes
     * @return LegalReview
     * @throws \Throwable
     */
    public function create(array $attributes): LegalReview
    {
        $attributes = collect($attributes);

        return $this->legalReviewService->createWithAttachment(
            $attributes->except('upload_file')->toArray(),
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
    public function update(int $id, array $attributes, bool $isAutosave = false): void
    {
        $attributes = collect($attributes);

        $this->legalReviewService->updateWithAttachment(
            $id,
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
            $isAutosave
        );
    }
    
    public function createOrUpdateAutosave(FormCreateAutosaveRequest $request): LegalReview
    {
        $id = $request->input('id');
        if ($id) {
            $this->update($id, $request->validated(), true);

            return $this->find($id);
        } 

        return $this->create($request->validated());
    }

    /**
     * Delete legal review by ID
     *
     * @param integer $id
     * @return void
     * @throws \Throwable
     */
    public function delete(int $id): void
    {
        $this->legalReviewService->delete($id);
    }
}
