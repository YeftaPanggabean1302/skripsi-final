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
        //     'total_proposal' => in_array('total_proposal', $request->active_chart) ?
        //     $this->summaryChartService->totalProposal($startDate, $endDate) : null,

        //     'total_program_realization' => in_array('total_program_realization', $request->active_chart) ?
        //     $this->summaryChartService->totalProgramRealization($startDate, $endDate) : null,

        //     'budget_realization_percentage' => in_array('budget_realization_percentage', $request->active_chart) ?
        //     $this->summaryChartService->budgetRealizationPercentage($startDate, $endDate) : null,

        //     'proposal_progress_percentages' => in_array('proposal_progress_percentages', $request->active_chart) ?
        //     $this->summaryChartService->proposalProgressPercentages($startDate, $endDate) : null,

        //     'commitment_budget' => in_array('commitment_budget', $request->active_chart) ?
        //     $this->commitmentBudgetChartService->getChartData($startDate, $endDate) : null,

        //     'paid_proposal_by_stakeholder' => in_array('paid_proposal_by_stakeholder', $request->active_chart) ?
        //     $this->paidProposalByStakeholderChartService->getChartData($startDate, $endDate) : null,

        //     'paid_proposal_by_province' => in_array('paid_proposal_by_province', $request->active_chart) ?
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
