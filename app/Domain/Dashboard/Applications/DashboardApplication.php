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
use App\Domain\IAM\Constants\PermissionConstant;

class DashboardApplication
{
    public function __construct(
        private readonly CommitmentBudgetChartService $commitmentBudgetChartService,
        private readonly SummaryChartService $summaryChartService,
        private readonly PaidProposalByProvinceChartService $paidProposalByProvinceChartService,
        private readonly PaidProposalByStakeholderChartService $paidProposalByStakeholderChartService,
        private readonly PaidProposalByRegionChartService $paidProposalByRegionChartService,
        private readonly DistributionMemoCommitmentChartService $distributionMemoCommitmentChartService,
    ) {}

    /**
     * Menampilkan data semua berdasarkan request
     *
     * @param DashboardFilterRequest $request
     * @return array
     */
    public function fetch(DashboardFilterRequest $request = null, array $permissions = []): array
    {
        $data = [];
        $year = $request->year ?? date('Y');

        $dateFilterService = new DateFilterService($year, $request->sub_period);

        [$startDate, $endDate] = $dateFilterService->getDateRange();

        $activeChart = $request->active_chart ?? config('smi.dashboard_active');

        $activeCharts = explode(',', $activeChart);

        $data = [
            'total_proposal' => in_array('total_proposal', $activeCharts) && in_array(PermissionConstant::DASHBOARD_JUMLAH_PROPOSAL, $permissions) ?
                $this->summaryChartService->totalProposal($startDate, $endDate) : null,

            'total_program_realization' => in_array('total_program_realization', $activeCharts) && in_array(PermissionConstant::DASHBOARD_JUMLAH_REALISASI_PROGRAM, $permissions) ?
                $this->summaryChartService->totalProgramRealization($startDate, $endDate) : null,

            'budget_realization_percentage' => in_array('budget_realization_percentage', $activeCharts) && in_array(PermissionConstant::DASHBOARD_PRESENTASE_REALISASI_ANGGARAN, $permissions) ?
                $this->summaryChartService->budgetRealizationPercentage($startDate, $endDate) : null,

            'proposal_progress_percentages' => in_array('proposal_progress_percentages', $activeCharts) && in_array(PermissionConstant::DASHBOARD_REKAP_PROGRES_PROGRAM, $permissions) ?
                $this->summaryChartService->proposalProgressPercentages($startDate, $endDate) : null,

            'commitment_budget' => in_array('commitment_budget', $activeCharts) && in_array(PermissionConstant::DASHBOARD_ANGGARAN, $permissions) ?
                $this->commitmentBudgetChartService->getChartData($startDate, $endDate) : null,

            'paid_proposal_by_stakeholder' => in_array('paid_proposal_by_stakeholder', $activeCharts) && in_array(PermissionConstant::DASHBOARD_PROGRAM_BERDASARKAN_STAKEHOLDER, $permissions) ?
                $this->paidProposalByStakeholderChartService->getChartData($startDate, $endDate) : null,

            'paid_proposal_by_province' => in_array('paid_proposal_by_province', $activeCharts) ?
                $this->paidProposalByProvinceChartService->getChartData($startDate, $endDate) : null,

            'paid_proposal_by_region' => in_array('paid_proposal_by_region', $activeCharts) && in_array(PermissionConstant::DASHBOARD_ANGGARAN_PER_WILAYAH, $permissions) ?
                $this->paidProposalByRegionChartService->getChartData($startDate, $endDate) : null,

            'distribution_memo_commitment_percentage_table' => in_array('distribution_memo_commitment_percentage_table', $activeCharts) &&  in_array(PermissionConstant::DASHBOARD_SEBARAN_WILAYAH_BANTUAN, $permissions)
                ? $this->distributionMemoCommitmentChartService->getBarChartData($startDate, $endDate, $year)
                : null,

            'distribution_memo_commitment_percentage' => in_array('distribution_memo_commitment_percentage', $activeCharts) && in_array(PermissionConstant::DASHBOARD_SEBARAN_WILAYAH_BANTUAN, $permissions)
                ? $this->distributionMemoCommitmentChartService->getChartData($startDate, $endDate)
                : null,
        ];

        return $data;
    }
}
