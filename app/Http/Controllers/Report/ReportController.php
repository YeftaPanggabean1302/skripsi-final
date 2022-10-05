<?php

namespace App\Http\Controllers\Report;

use App\Domain\Report\Applications\ReportSectorIndexApplication;
use App\Domain\Report\Applications\ReportSectorIndexBudgetApplication;
use App\Domain\Report\Applications\ReportSectorIndexRecapApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Shareds\ApplicationLayer;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function __construct(
        public ReportSectorIndexApplication $reportSectorIndexApplication,
        public ReportSectorIndexRecapApplication $reportSectorIndexRecapApplication,
        public ReportSectorIndexBudgetApplication $reportSectorIndexBudgetApplication,
    )
    {
    }

    public function sectorIndex(DataTableRequest $request) {
        $sector = $this->reportSectorIndexApplication->fetch($request);

        // delete this after finished developing
        // return response()->json($sector);
        return Inertia::render('Reports/Sector/index', ['data' => $sector]);
    }

    public function sectorRecapIndex(DataTableRequest $request) {
        $sector = $this->reportSectorIndexRecapApplication->fetch($request);

        // delete this after finished developing
        // return response()->json($sector);
        return Inertia::render('Reports/Sector/Recap', ['data' => $sector]);
    }

    public function sectorBudgetIndex(DataTableRequest $request) {
        // TODO: Fix logic tahapan tiap memo
        $sector = $this->reportSectorIndexBudgetApplication->fetch($request);

        // delete this after finished developing
        // return response()->json($sector);
        return Inertia::render('Reports/Sector/Budget', ['data' => $sector]);
    }
}
