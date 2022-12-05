<?php

namespace App\Domain\Dashboard\Applications;

use App\Domain\Dashboard\Services\DateFilterService;
use App\Http\Requests\Dashboard\DashboardFilterRequest;
use App\Domain\Dashboard\Services\CommitmentBudgetChartService;
use App\Domain\Dashboard\Services\DistributionMemoCommitmentChartService;
use App\Domain\Dashboard\Services\PaidProposalByProvinceChartService;
use App\Domain\Dashboard\Services\PaidProposalByRegionChartService;
use App\Domain\Dashboard\Services\PaidProposalByStakeholderChartService;
use App\Domain\Dashboard\Services\SummaryChartService;

class DashboardApplication
{
    public function __construct(
        private readonly CommitmentBudgetChartService $commitmentBudgetChartService,
        private readonly SummaryChartService $summaryChartService,
        private readonly PaidProposalByProvinceChartService $paidProposalByProvinceChartService,
        private readonly PaidProposalByStakeholderChartService $paidProposalByStakeholderChartService,
        private readonly PaidProposalByRegionChartService $paidProposalByRegionChartService,
        private readonly DistributionMemoCommitmentChartService $distributionMemoCommitmentChartService,
    ) {
    }

    /**
     * Menampilkan data semua berdasarkan request
     *
     * @param DashboardFilterRequest $request
     * @return array
     */
    public function fetch(DashboardFilterRequest $request = null): array
    {
        $data = [];
        $year = $request->year ?? date('Y');

        $dateFilterService = new DateFilterService($year, $request->sub_period);

        [$startDate, $endDate] = $dateFilterService->getDateRange();

        $activeChart = $request->active_chart ?? 'total_proposal,total_program_realization,budget_realization_percentage,proposal_progress_percentages,commitment_budget,paid_proposal_by_stakeholder,paid_proposal_by_province,paid_proposal_by_region,distribution_memo_commitment_percentage';

        $activeCharts = explode(',', $activeChart);

        $data = [
            'total_proposal' => in_array('total_proposal', $activeCharts) ?
            $this->summaryChartService->totalProposal($startDate, $endDate) : null,

            'total_program_realization' => in_array('total_program_realization', $activeCharts) ?
            $this->summaryChartService->totalProgramRealization($startDate, $endDate) : null,

            'budget_realization_percentage' => in_array('budget_realization_percentage', $activeCharts) ?
            $this->summaryChartService->budgetRealizationPercentage($startDate, $endDate) : null,

            'proposal_progress_percentages' => in_array('proposal_progress_percentages', $activeCharts) ?
            $this->summaryChartService->proposalProgressPercentages($startDate, $endDate) : null,

            'commitment_budget' => in_array('commitment_budget', $activeCharts) ?
            $this->commitmentBudgetChartService->getChartData($startDate, $endDate) : null,

            'paid_proposal_by_stakeholder' => in_array('paid_proposal_by_stakeholder', $activeCharts) ?
            $this->paidProposalByStakeholderChartService->getChartData($startDate, $endDate) : null,

            'paid_proposal_by_province' => in_array('paid_proposal_by_province', $activeCharts) ?
            $this->paidProposalByProvinceChartService->getChartData($startDate, $endDate) : null,

            'paid_proposal_by_region' => in_array('paid_proposal_by_region', $activeCharts) ?
            $this->paidProposalByRegionChartService->getChartData($startDate, $endDate) : null,

            'paid_proposal_by_region_table' => in_array('paid_proposal_by_region', $activeCharts) ?
            $this->paidProposalByRegionChartService->getTableData($startDate, $endDate) : null,

            'distribution_memo_commitment_percentage' => in_array('distribution_memo_commitment_percentage', $activeCharts) ? $this->distributionMemoCommitmentChartService->getChartData($startDate, $endDate) : null,
        ];

        return $data;
    }
}
