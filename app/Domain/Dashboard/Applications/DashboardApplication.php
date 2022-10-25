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
     * @param DashboardFilterRequest $request
     * @return array
     */
    public function fetch(DashboardFilterRequest $request = null): array
    {
        $data = [];
        $year = $request->year ?? date('Y');
        
        // $dateFilterService = new DateFilterService($year, $request->period, $request->sub_period);
        // TODO: delete when request from FE is done, replace with above
        $dateFilterService = new DateFilterService($year, null, null);

        [$startDate, $endDate] = $dateFilterService->getDateRange();

        // $data = [
        //     'total_proposal' => $request->proposal_total ?
        //     $this->summaryChartService->totalProposal($startDate, $endDate) : null,
        //     'total_program_realization' => $request->paid_proposal_total ?
        //     $this->summaryChartService->totalProgramRealization($startDate, $endDate) : null,
        //     'budget_realization_percentage' => $request->paid_commitment_percentage ?
        //     $this->summaryChartService->budgetRealizationPercentage($startDate, $endDate) : null,
        //     'proposal_progress_percentages' => $request->proposal_phase_percentages ?
        //     $this->summaryChartService->proposalProgressPercentages($startDate, $endDate) : null,
        //     'commitment_budget' => $request->commitment_budget_chart ?
        //     $this->commitmentBudgetChartService->getChartData($startDate, $endDate) : null,
        //     'paid_proposal_by_stakeholder' => $request->paid_proposal_by_stakeholder_chart ?
        //     $this->paidProposalByStakeholderChartService->getChartData($startDate, $endDate) : null,
        //     'paid_proposal_by_province' => $request->paid_proposal_by_province_chart ?
        //     $this->paidProposalByProvinceChartService->getChartData($startDate, $endDate) : null,
        // ];

        $data = [
            'total_proposal' =>
            $this->summaryChartService->totalProposal($startDate, $endDate),
            'total_program_realization' =>
            $this->summaryChartService->totalProgramRealization($startDate, $endDate),
            'budget_realization_percentage' =>
            $this->summaryChartService->budgetRealizationPercentage($startDate, $endDate),
            'proposal_progress_percentages' =>
            $this->summaryChartService->proposalProgressPercentages($startDate, $endDate),
            'commitment_budget' =>
            $this->commitmentBudgetChartService->getChartData($startDate, $endDate),
            'paid_proposal_by_stakeholder' =>
            $this->paidProposalByStakeholderChartService->getChartData($startDate, $endDate),
            'paid_proposal_by_province' =>
            $this->paidProposalByProvinceChartService->getChartData($startDate, $endDate),
        ];

        return $data;
    }
}
