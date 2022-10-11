<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Transaction\Applications\LegalReviewSubmissionCrudApplication;

class LegalReviewSubmissionLogService
{

    public function __construct(
        private readonly LegalReviewSubmissionCrudApplication $legalReviewSubmissionCrudApplication,
    ) {
    }

    /**
     * Get selected legal review submission logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     * 
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getLegalReviewSubmissionLogs(int $id): array
    {
        $activities = [];
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->find($id);

        $legalReviewSubmissionActivity = $legalReviewSubmission->activities()
            ->select('id', 'description', 'causer_id', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();
        $user = User::where('id', (int)$legalReviewSubmissionActivity->first()->causer_id)
            ->with('role')
            ->first();

        foreach ($legalReviewSubmissionActivity as $item) {
            $properties = $item->properties->toArray();

            $activities[] = insertLogArray(
                $item->description,
                $item->created_at,
                $user
            );
        }

        return collect($activities)->take(10)->toArray();
    }
}
