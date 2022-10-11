<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Transaction\Applications\SpmCrudApplication;

class SpmLogService
{

    public function __construct(
        private readonly SpmCrudApplication $spmCrudApplication,
    ) {
    }

    /**
     * Get selected spm logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     * 
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getSpmLogs(int $id): array
    {
        $activities = [];
        $spm = $this->spmCrudApplication->find($id);

        $spmActivity = $spm->activities()
            ->select('id', 'description', 'causer_id', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();
        $user = User::where('id', (int)$spmActivity->first()->causer_id)
            ->with('role')
            ->first();

        foreach ($spmActivity as $item) {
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
