<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Applications\DistributionMemoCrudApplication;

class DistributionMemoLogService
{

    public function __construct(
        private readonly DistributionMemoCrudApplication $distributionMemoCrudApplication,
    ) {
    }

    /**
     * Get selected distribution memo logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     * 
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getDistributionMemoLogs(int $id): array
    {
        $activities = [];
        $distributionMemo = $this->distributionMemoCrudApplication->find($id);

        $distributionMemoActivity = $distributionMemo->activities()
            ->select('id', 'description', 'causer_id', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();
        $user = User::where('id', (int)$distributionMemoActivity->first()->causer_id)
            ->with('role')
            ->first();

        foreach ($distributionMemoActivity as $item) {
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
