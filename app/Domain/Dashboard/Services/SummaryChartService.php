<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;
use DivisionByZeroError;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Bast;
use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Proposal\Models\Survey;
use App\Domain\Transaction\Models\Pks;
use App\Domain\Transaction\Models\Spm;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Transaction\Models\LegalReview;
use App\Domain\Transaction\Enums\PksStatusEnum;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Models\LegalReviewSubmission;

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

        try {
            return round($sumSpmPayment / $sumDistributionMemos * 100, 2);
        } catch (DivisionByZeroError $e) {
            return 0;
        }
    }

    /**
     * Get the percentages of proposal progress in the given date range.
     *
     * @param Carbon $startDate The start date.
     * @param Carbon $endDate The end date.
     * @return float[] The percentages of proposal progress.
     */
    public function proposalProgressPercentages(Carbon $startDate, Carbon $endDate): array
    {
        $totalProposal = Proposal::where('is_usable', true)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        $totalSurvey = Survey::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        $totalFsa = Fsa::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        $totalAssessment = Assessment::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        $totalDistributionMemo = DistributionMemo::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->sum('total');

        $totalFpkk = Fpkk::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        $totalLegalReview = LegalReviewSubmission::where('status', LegalReviewStatus::LEGAL_REVIEW_APPROVED_FROM_RECEIVER)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->sum('count');

        $totalPks = Pks::where('status', PksStatusEnum::PKS_APPROVED)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        $totalBast = Bast::where('is_proposal_selectable', true)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        $totalSpm = Spm::where('is_proposal_selectable', true)
            ->where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        return [
            'survey' => $this->calculatePercentage($totalSurvey, $totalProposal),
            'fsa' => $this->calculatePercentage($totalFsa, $totalProposal),
            'assessment' => $this->calculatePercentage($totalAssessment, $totalProposal),
            'distribution_memo' => $this->calculatePercentage($totalDistributionMemo, $totalProposal),
            'fpkk' => $this->calculatePercentage($totalFpkk, $totalProposal),
            'legal_review' => $this->calculatePercentage($totalLegalReview, $totalProposal),
            'pks' => $this->calculatePercentage($totalPks, $totalProposal),
            'bast' => $this->calculatePercentage($totalBast, $totalProposal),
            'spm' => $this->calculatePercentage($totalSpm, $totalProposal),
        ];
    }

    /**
     * Calculate the percentage based on the given numerator and denominator.
     * If denominator is zero, return zero.
     *
     * @param float $numerator The numerator.
     * @param float $denominator The denominator.
     * @return float The percentage.
     */
    private function calculatePercentage(float $numerator, float $denominator): float
    {
        if ($denominator === 0) {
            return 0;
        }

        try {
            return round($numerator / $denominator * 100, 2);
        } catch (DivisionByZeroError $e) {
            return 0;
        }
    }
}
