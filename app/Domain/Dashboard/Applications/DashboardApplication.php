<?php

namespace App\Domain\Dashboard\Applications;

use Carbon\Carbon;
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
        $dateRange = (new DateFilterService(2022, null, null))->getDateRange();

        $startDate = new Carbon($dateRange['start_date']);
        $endDate = new Carbon($dateRange['end_date']);

        return $data;
    }
}
