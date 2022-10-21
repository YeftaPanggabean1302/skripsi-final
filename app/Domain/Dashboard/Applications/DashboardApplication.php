<?php

namespace App\Domain\Dashboard\Applications;

use App\Domain\Dashboard\Services\DateFilterService;
use App\Http\Requests\Dashboard\DashboardFilterRequest;
use App\Domain\Dashboard\Services\CommitmentBudgetChartService;
use App\Domain\Dashboard\Services\PaidProposalByProvinceChartService;
use App\Domain\Dashboard\Services\PaidProposalByStakeholderChartService;
use App\Domain\Dashboard\Services\SummaryChartService;

class DashboardApplication
{
    public function __construct(
        private readonly CommitmentBudgetChartService $commitmentBudgetChartService,
        private readonly SummaryChartService $summaryChartService,
        private readonly PaidProposalByProvinceChartService $paidProposalByProvinceChartService,
        private readonly PaidProposalByStakeholderChartService $paidProposalByStakeholderChartService,
    ) {
    }

    /**
     * Menampilkan data semua berdasarkan request
     *
     * @param DashboardFilterRequest|null $request
     * @return array
     */
    public function fetch(DashboardFilterRequest $request = null): array
    {
        $data = [];
        $dateFilterService = new DateFilterService(null, null, null);
        [$startDate, $endDate] = $dateFilterService->getDateRange();

        $data = [
            'total_proposal' => $this->summaryChartService->totalProposal($startDate, $endDate),
            'total_program_realization' => $this->summaryChartService->totalProgramRealization($startDate, $endDate),
            'budget_realization_percentage' => $this->summaryChartService->budgetRealizationPercentage($startDate, $endDate),
            'proposal_progress_percentages' => $this->summaryChartService->proposalProgressPercentages($startDate, $endDate),
            'commitment_budget' => $this->commitmentBudgetChartService->getChartData($startDate, $endDate),
            'paid_proposal_by_stakeholder' => $this->paidProposalByStakeholderChartService->getChartData($startDate, $endDate),
            'paid_proposal_by_province' => $this->paidProposalByProvinceChartService->getChartData($startDate, $endDate),
        ];

        return $data;
    }
}
