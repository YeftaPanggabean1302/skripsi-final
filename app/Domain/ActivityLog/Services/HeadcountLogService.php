<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\MasterData\Applications\Headcount\HeadcountCrudApplication;
use App\Domain\MasterData\Models\HeadcountTransactionLog;

class HeadcountLogService
{

    public function __construct(
        private readonly HeadcountCrudApplication $headcountCrudApplication,
    ) {
    }

    /**
     * Get selected headcount logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getHeadcountLogs(int $id): array
    {
        $activities = [];
        $headcount = $this->headcountCrudApplication->find($id);

        $headcountActivity = $headcount->activities()
            ->select('description', 'causer_id', 'causer_type', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();

        $headcountTransactionLogs = HeadcountTransactionLog::get();

        $mergedData = collect($headcountActivity)->merge($headcountTransactionLogs)->sortByDesc('created_at');

        foreach ($mergedData as $item) {

            if ($item->budget_amount) {
                if ($causer = User::where('id', $item->created_by)->with('role')->first()) {
                    $activities[] = insertLogArray($item->description,
                        $item->created_at,
                        $causer
                    );
                }
                continue;
            }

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
