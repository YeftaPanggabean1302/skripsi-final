<?php

namespace App\Http\Controllers\Report;

use App\Domain\Report\Applications\ReportSectorCrudApplication;
use App\Domain\Report\Applications\ReportSectorIndexApplication;
use App\Domain\Report\Applications\ReportSectorIndexBudgetApplication;
use App\Domain\Report\Applications\ReportSectorIndexRecapApplication;
use App\Domain\Report\Applications\ReportStakeholderIndexBudgetApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use PDF;
use Inertia\Response;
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

    /**
     * Show Sector report page
     * 
     * @param DataTableRequest $request
     * @return Response
     */
    public function sectorIndex(DataTableRequest $request): Response
    {
        $response = [
            'data' => $this->reportSectorIndexApplication->fetch($request),
            'batchList' => $this->reportSectorIndexApplication->periodeOptions(),
            'subBatchList' => $this->reportSectorIndexApplication->subPeriodeOptions(),
            'yearList' => $this->reportSectorIndexApplication->yearOptions(),
        ];

        return Inertia::render('Reports/Sector/index', $response);
    }

    /**
     * Show Sector Recap report page
     * 
     * @param DataTableRequest $request
     * @return Response
     */
    public function sectorRecapIndex(DataTableRequest $request): Response
    {
        $response = [
            'data' => $this->reportSectorIndexRecapApplication->fetch($request),
            'yearList' => $this->reportSectorIndexRecapApplication->yearOptions(),
        ];

        return Inertia::render('Reports/Sector/Recap', $response);
    }

    /**
     * Show Sector Budget report page
     * 
     * @param DataTableRequest $request
     * @return Response
     */
    public function sectorBudgetIndex(DataTableRequest $request): Response
    {
        $response = [
            'data' => $this->reportSectorIndexBudgetApplication->fetch($request),
            'yearList' => $this->reportSectorIndexBudgetApplication->yearOptions(),
        ];

        return Inertia::render('Reports/Sector/Budget', $response);
    }

    /**
     * Show Sector report stakeholder page
     * 
     * @param DataTableRequest $request
     * @return Response
     */
    public function stakeholderBudgetIndex(DataTableRequest $request): Response
    {
        $response = [
            'data' => $this->reportStakeholderIndexBudgetApplication->fetch($request),
            'yearList' => $this->reportStakeholderIndexBudgetApplication->yearOptions(),
            'batchList' => $this->reportStakeholderIndexBudgetApplication->phaseOptions(),
        ];

        return Inertia::render('Reports/Stakeholder/Budget', ['data' => $response]);
    }

    /**
     * Download Report As PDF
     * 
     * @param DataTableRequest $request
     * @return 
     */
    public function downloadReport(DataTableRequest $request)
    {
        $sector = $this->reportSectorCrudApplication->getSectorWithProposal($request);
        
        $data = [
            'year' => getValueOrDefault($request->year, [], 0),
            'periode' => getValueOrDefault($request->batch, [], 0),
            'subperiode' => getValueOrDefault($request->sub_batch, [], 0),
            'Sector' => $sector,
            'SectorProposal' => $this->reportSectorIndexApplication->statistic($sector),
            'SectorRecap' => $this->reportSectorIndexRecapApplication->statistic($sector),
            'SectorBudget' => $this->reportSectorIndexBudgetApplication->statistic($sector),
        ];

        $pdf = PDF::loadView('report', ['data' => $data]);
        return $pdf->download("report.pdf");
    }
}
