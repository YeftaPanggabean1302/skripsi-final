<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Transaction\Applications\DraftPksCrudApplication;

class DraftPksLogService
{

    public function __construct(
        private readonly DraftPksCrudApplication $draftPksCrudApplication,
    ) {
    }

    /**
     * Get selected draft pks logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     * 
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getDraftPksLogs(int $id): array
    {
        $activities = [];
        $draftPks = $this->draftPksCrudApplication->find($id);

        $draftPksActivity = $draftPks->activities()
            ->select('id', 'description', 'causer_id', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();
        $user = User::where('id', (int)$draftPksActivity->first()->causer_id)
            ->with('role')
            ->first();

        foreach ($draftPksActivity as $item) {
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
