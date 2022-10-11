<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Applications\BastCrudApplication;

class BastLogService
{

    public function __construct(
        private readonly BastCrudApplication $bastCrudApplication,
    ) {
    }

    /**
     * Get selected bast logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     * 
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getBastLogs(int $id): array
    {
        $activities = [];
        $bast = $this->bastCrudApplication->find($id);

        $bastActivity = $bast->activities()
            ->select('id', 'description', 'causer_id', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();
        $user = User::where('id', (int)$bastActivity->first()->causer_id)
            ->with('role')
            ->first();

        foreach ($bastActivity as $item) {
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
