<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Transaction\Applications\PksCrudApplication;

class PksLogService
{

    public function __construct(
        private readonly PksCrudApplication $pksCrudApplication,
    ) {
    }

    /**
     * Get selected pks logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     * 
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getPksLogs(int $id): array
    {
        $activities = [];
        $pks = $this->pksCrudApplication->find($id);

        $pksActivity = $pks->activities()
            ->select('id', 'description', 'causer_id', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();
        $user = User::where('id', (int)$pksActivity->first()->causer_id)
            ->with('role')
            ->first();

        foreach ($pksActivity as $item) {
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
