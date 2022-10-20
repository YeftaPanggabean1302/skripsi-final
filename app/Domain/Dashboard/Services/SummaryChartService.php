<?php

namespace App\Domain\Dashboard\Services;

use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Transaction\Models\Spm;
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

    /**
     * Count the program realization in the given date range.
     *
     * @param Carbon $startDate The start date.
     * @param Carbon $endDate The end date.
     * @return int The program realization.
     */
    public function totalProgramRealization(Carbon $startDate, Carbon $endDate): int
    {
        return Spm::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();
    }

    /**
     * Count the budget realization percentage in the given date range.
     *
     * @param Carbon $startDate The start date.
     * @param Carbon $endDate The end date.
     * @return float The budget realization percentage.
     */
    public function budgetRealizationPercentage(Carbon $startDate, Carbon $endDate): float
    {
        $sumDistributionMemos = DistributionMemo::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->sum('commitment');

        $sumSpmPayment = Spm::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->sum('payment_amount');

        if ($sumDistributionMemos === 0) {
            return 0;
        }

        return round($sumSpmPayment / $sumDistributionMemos * 100, 2);
    }
}
