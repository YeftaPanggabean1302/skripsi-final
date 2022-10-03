<?php

namespace App\Http\Controllers\Report;

use App\Domain\Report\Applications\ReportSectorIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Shareds\ApplicationLayer;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function __construct(
        public ReportSectorIndexApplication $reportSectorIndexApplication,
    )
    {
    }

    public function sectorIndex(DataTableRequest $request) {
        $sector = $this->reportSectorIndexApplication->fetch($request);

        return response()->json($sector);
        // return Inertia::render('Dashboard', ['data' => $sector]);
    }

    public function sectorRecapIndex(DataTableRequest $request) {

    }
}
