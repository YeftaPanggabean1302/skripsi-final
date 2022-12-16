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
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Transaction\Models\LegalReview;
use App\Domain\Transaction\Enums\PksStatusEnum;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Transaction\Enums\LegalReviewStatus;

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
        $totalProposal = $this->totalProposal($startDate, $endDate);
        
        $paidProposalIds = Spm::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->select('proposal_id')
            ->distinct()
            ->get();

        if ($totalProposal == null || $paidProposalIds == null) {
            return 0;
        }

        foreach ($paidProposalIds as $item) {
            $proposal = Proposal::where('id', $item->proposal_id)->with('assessment')->first();
            if ($proposal->assessment->stage_percentage !== null) {
                $stagePercentage = explode(',', $proposal->assessment->stage_percentage);
                $totalProposal += count($stagePercentage) - 1;
            }
        }
        
        $paidProposalCount = Spm::where('status', ProposalStatus::DONE)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->count();

        try {
            return round($paidProposalCount /  $totalProposal * 100, 2);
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
        $totalProposal = Proposal::whereBetween('created_at', [$startDate, $endDate])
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

        $totalLegalReview = LegalReview::where('status', LegalReviewStatus::PROCESS_UPDATE_PKS)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        $totalPks = Pks::where('status', PksStatusEnum::PKS_APPROVED)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        $totalBast = Bast::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        $totalSpm = Spm::where('status', ProposalStatus::DONE)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        return [
            'Survey' => $this->calculatePercentage($totalSurvey, $totalProposal),
            'FSA' => $this->calculatePercentage($totalFsa, $totalProposal),
            'Assessment' => $this->calculatePercentage($totalAssessment, $totalProposal),
            'Memo Penyaluran' => $this->calculatePercentage($totalDistributionMemo, $totalProposal),
            'FPKK' => $this->calculatePercentage($totalFpkk, $totalProposal),
            'Legal Review' => $this->calculatePercentage($totalLegalReview, $totalProposal),
            'PKS' => $this->calculatePercentage($totalPks, $totalProposal),
            'BAST' => $this->calculatePercentage($totalBast, $totalProposal),
            'SPM/PUM' => $this->calculatePercentage($totalSpm, $totalProposal),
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
