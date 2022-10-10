<?php

namespace App\Http\Controllers\Report;

use App\Domain\Report\Applications\ReportSectorCrudApplication;
use App\Domain\Report\Applications\ReportSectorIndexApplication;
use App\Domain\Report\Applications\ReportSectorIndexBudgetApplication;
use App\Domain\Report\Applications\ReportSectorIndexRecapApplication;
use App\Domain\Report\Applications\ReportStakeholderIndexBudgetApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Shareds\ApplicationLayer;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function __construct(
        private ReportSectorIndexApplication $reportSectorIndexApplication,
        private ReportSectorIndexRecapApplication $reportSectorIndexRecapApplication,
        private ReportSectorIndexBudgetApplication $reportSectorIndexBudgetApplication,
        private ReportStakeholderIndexBudgetApplication $reportStakeholderIndexBudgetApplication,
        private ReportSectorCrudApplication $reportSectorCrudApplication,
    )
    {
    }

    public function sectorIndex(DataTableRequest $request) 
    {
        $response = [
            'data' => $this->reportSectorIndexApplication->fetch($request),
            'month_option' => $this->reportSectorIndexApplication->periodeOptions(),
            'year_option' => $this->reportSectorIndexApplication->yearOptions(),
        ];
        // delete this after finished developing
        // return response()->json($response);
        return Inertia::render('Reports/Sector/index', $response);
    }

    public function sectorRecapIndex(DataTableRequest $request) 
    {
        $response = [
            'data' => $this->reportSectorIndexRecapApplication->fetch($request),
            'year_option' => $this->reportSectorIndexRecapApplication->yearOptions(),
        ];
        // delete this after finished developing
        // return response()->json($response);
        return Inertia::render('Reports/Sector/Recap', $response);
    }

    public function sectorBudgetIndex(DataTableRequest $request) 
    {
        $response = [
            'data' => $this->reportSectorIndexBudgetApplication->fetch($request),
            'year_option' => $this->reportSectorIndexBudgetApplication->yearOptions(),
        ];
        // delete this after finished developing
        // return response()->json($response);
        return Inertia::render('Reports/Sector/Budget', $response);
    }

    public function stakeholderBudgetIndex(DataTableRequest $request) 
    {
        $stakeholder = $this->reportStakeholderIndexBudgetApplication->fetch($request);

        // delete this after finished developing
        // return response()->json($stakeholder);
        return Inertia::render('Reports/Stakeholder/Budget', ['data' => $stakeholder]);
    }

    public function downloadReport() 
    {
        $sector = $this->reportSectorCrudApplication->getSectorWithProposal();

        $sectorProposal = $this->reportSectorIndexApplication->statistic($sector);
        $sectorRecap = $this->reportSectorIndexRecapApplication->statistic($sector);
        $sectorBudget = $this->reportSectorIndexBudgetApplication->statistic($sector);

        return $this->reportSectorCrudApplication->toPdf($sectorProposal, $sectorRecap, $sectorBudget, 'Proposal Sector');
    }
}
