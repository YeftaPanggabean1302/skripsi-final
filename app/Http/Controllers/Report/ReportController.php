<?php

namespace App\Http\Controllers\Report;

use App\Domain\Report\Applications\ReportSectorCrudApplication;
use App\Domain\Report\Applications\ReportSectorIndexApplication;
use App\Domain\Report\Applications\ReportSectorIndexBudgetApplication;
use App\Domain\Report\Applications\ReportSectorIndexRecapApplication;
use App\Domain\Report\Applications\ReportStakeholderIndexBudgetApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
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
            'month_option' => $this->reportSectorIndexApplication->periodeOptions(),
            'year_option' => $this->reportSectorIndexApplication->yearOptions(),
        ];

        return Inertia::render('Reports/Sector/index', $response);
    }

    /**
     * Show Sector Recap report page
     * 
     * @param DataTableRequest $request
     * @return Response
     */
    public function sectorRecapIndex(DataTableRequest $request) 
    {
        $response = [
            'data' => $this->reportSectorIndexRecapApplication->fetch($request),
            'year_option' => $this->reportSectorIndexRecapApplication->yearOptions(),
        ];

        return Inertia::render('Reports/Sector/Recap', $response);
    }

    /**
     * Show Sector Budget report page
     * 
     * @param DataTableRequest $request
     * @return Response
     */
    public function sectorBudgetIndex(DataTableRequest $request) 
    {
        $response = [
            'data' => $this->reportSectorIndexBudgetApplication->fetch($request),
            'year_option' => $this->reportSectorIndexBudgetApplication->yearOptions(),
        ];

        return Inertia::render('Reports/Sector/Budget', $response);
    }

    /**
     * Show Sector report stakeholder page
     * 
     * @param DataTableRequest $request
     * @return Response
     */
    public function stakeholderBudgetIndex(DataTableRequest $request)
    {
        $response = [
            'data' => $this->reportStakeholderIndexBudgetApplication->fetch($request),
            'year_option' => $this->reportStakeholderIndexBudgetApplication->yearOptions(),
            'phase_option' => $this->reportStakeholderIndexBudgetApplication->phaseOptions(),
        ];

        return Inertia::render('Reports/Stakeholder/Budget', ['data' => $response]);
    }

    /**
     * Download Report As PDF
     * 
     * @param 
     * @return 
     */
    public function downloadReport() 
    {
        // TODO: Need to Complete
        $sector = $this->reportSectorCrudApplication->getSectorWithProposal();

        $sectorProposal = $this->reportSectorIndexApplication->statistic($sector);
        $sectorRecap = $this->reportSectorIndexRecapApplication->statistic($sector);
        $sectorBudget = $this->reportSectorIndexBudgetApplication->statistic($sector);

        return $this->reportSectorCrudApplication->toPdf($sectorProposal, $sectorRecap, $sectorBudget, 'Proposal Sector');
    }
}
