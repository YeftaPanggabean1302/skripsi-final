<?php

namespace App\Domain\Dashboard\Applications;

use App\Domain\Dashboard\Services\DateFilterService;
use App\Http\Requests\Dashboard\DashboardFilterRequest;
use App\Domain\Dashboard\Services\CommitmentBudgetChartService;
use App\Domain\Dashboard\Services\SummaryChartService;

class DashboardApplication
{
    public function __construct(
        private readonly CommitmentBudgetChartService $commitmentBudgetChartService,
        private readonly SummaryChartService $summaryChartService,
    ) {
    }

    /**
     * Menampilkan data semua berdasarkan request
     *
     * @param DashboardFilterRequest $request
     * @return array
     */
    // DashboardFilterRequest $request
    public function fetch(): array
    {
        $data = [];
        $dateFilterService = new DateFilterService(null, null, null);
        [$startDate, $endDate] = $dateFilterService->getDateRange();

        $data['total_proposal'] = $this->summaryChartService->totalProposal($startDate, $endDate);

        return $data;
    }
}
