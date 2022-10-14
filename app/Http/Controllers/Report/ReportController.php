<?php

namespace App\Http\Controllers\Report;

use App\Domain\Report\Applications\ReportSectorApplication;
use App\Domain\Report\Applications\ReportSectorIndexApplication;
use App\Domain\Report\Applications\ReportSectorIndexBudgetApplication;
use App\Domain\Report\Applications\ReportSectorIndexRecapApplication;
use App\Domain\Report\Applications\ReportStakeholderIndexBudgetApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Resources\Report\ReportBudgetDetailCollection;
use App\Http\Resources\Report\ReportIndexDetailCollection;
use App\Http\Resources\Report\ReportRecapDetailCollection;
use App\Http\Resources\Report\ReportStakeholderDetailCollection;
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
        private ReportSectorApplication $reportSectorApplication,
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
        $data = $this->reportSectorIndexApplication->fetch($request);

        $response = [
            'data' => [
                'items' => (new ReportIndexDetailCollection($this->reportSectorIndexApplication->statistic($data))),
                'meta' => $data->meta
            ],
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
        $data = $this->reportSectorIndexApplication->fetch($request);

        $response = [
            'data' => [
                'items' => (new ReportRecapDetailCollection($this->reportSectorIndexRecapApplication->statistic($data))),
                'meta' => $data->meta
            ],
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
        $data = $this->reportSectorIndexBudgetApplication->fetch($request);
        $items = $this->reportSectorIndexBudgetApplication->statistic($data);

        $response = [
            'data' => [
                'items' => (new ReportBudgetDetailCollection($items['sectors'])),
                'meta' => $data->meta
            ],
            'total' => $this->reportSectorIndexBudgetApplication->totalBudgetStatistic($items),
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
        $data = $this->reportStakeholderIndexBudgetApplication->fetch($request);

        $response = [
            'data' => [
                'items' => (new ReportStakeholderDetailCollection($this->reportStakeholderIndexBudgetApplication->statistic($data, $request))),
                'meta' => $data->meta
            ],
            'yearList' => $this->reportStakeholderIndexBudgetApplication->yearOptions(),
            'batchList' => $this->reportStakeholderIndexBudgetApplication->phaseOptions(),
        ];

        return Inertia::render('Reports/Stakeholder', $response);
    }

    /**
     * Download Report As PDF
     * 
     * @param DataTableRequest $request
     * @return 
     */
    public function downloadReport(DataTableRequest $request)
    {
        $sector = $this->reportSectorApplication->getSectorWithProposal($request);
        $itemsSectorBudget = $this->reportSectorIndexBudgetApplication->statistic($sector);

        $data = [
            'year' => getValueOrDefault($request->year, [], 0),
            'periode' => getValueOrDefault($request->batch, [], 0),
            'subperiode' => getValueOrDefault($request->sub_batch, [], 0),
            // TODO: uncomment jika diperlukan
            // 'Sector' => $sector->items,
            'SectorProposal' => $this->reportSectorIndexApplication->statistic($sector),
            'SectorRecap' => $this->reportSectorIndexRecapApplication->statistic($sector),
            'SectorBudget' => 
                [
                    'sectors' => $itemsSectorBudget, 
                    'total' => $this->reportSectorIndexBudgetApplication->totalBudgetStatistic($itemsSectorBudget)
                ]
        ];
        
        $pdf = PDF::loadView('report', ['data' => $data]);
        return $pdf->download("report.pdf");
    }
}
