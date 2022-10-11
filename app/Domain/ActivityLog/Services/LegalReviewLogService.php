<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Transaction\Applications\LegalReviewCrudApplication;

class LegalReviewLogService
{

    public function __construct(
        private readonly LegalReviewCrudApplication $legalReviewCrudApplication,
    ) {
    }

    /**
     * Get selected legal review logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     * 
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getLegalReviewLogs(int $id): array
    {
        $activities = [];
        $legalReview = $this->legalReviewCrudApplication->find($id);

        $legalReviewActivity = $legalReview->activities()
            ->select('id', 'description', 'causer_id', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();
        $user = User::where('id', (int)$legalReviewActivity->first()->causer_id)
            ->with('role')
            ->first();

        foreach ($legalReviewActivity as $item) {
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
