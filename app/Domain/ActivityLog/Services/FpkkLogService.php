<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Applications\FpkkCrudApplication;

class FpkkLogService
{

    public function __construct(
        private readonly FpkkCrudApplication $fpkkCrudApplication,
    ) {
    }

    /**
     * Get selected distribution logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     * 
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getFpkkLogs(int $id): array
    {
        $activities = [];
        $fpkk = $this->fpkkCrudApplication->find($id);

        $fpkkActivity = $fpkk->activities()
            ->select('id', 'description', 'causer_id', 'causer_type', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();

        foreach ($fpkkActivity as $item) {
            $properties = $item->properties->toArray();

            $user = $item->causer_type::find($item->causer_id);

            $activities[] = insertLogArray(
                $item->description,
                $item->created_at,
                $user
            );
        }

        return collect($activities)->take(10)->toArray();
    }
}
