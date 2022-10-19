<?php

namespace App\Domain\Dashboard\Services;

use App\Domain\Proposal\Models\Proposal;
use Carbon\Carbon;

class SummaryChartService
{
    /**
     * Count the total proposal in the given date range.
     *
     * @param Carbon $startDate The start date.
     * @param Carbon $endDate The end date.
     * @return int The total proposal.
     */
    public function totalProposal(Carbon $startDate, Carbon $endDate): int
    {
        return Proposal::whereBetween('created_at', [$startDate, $endDate])->count();
    }
}
