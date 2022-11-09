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
use App\Http\Resources\Report\ReportBudgetTotalResource;
use App\Http\Resources\Report\ReportIndexDetailCollection;
use App\Http\Resources\Report\ReportRecapDetailCollection;
use App\Http\Resources\Report\ReportStakeholderDetailCollection;
use Carbon\Carbon;
use Illuminate\Support\Facades\App;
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
            'data' => (new ReportIndexDetailCollection($data->items))->additional(['meta' => $data->meta]),
            'batchList' => $this->reportSectorIndexApplication->periodeOptions(),
            'subBatchSemesterList' => $this->reportSectorIndexApplication->subPeriodeSemesterOptions(),
            'subBatchTriwulanList' => $this->reportSectorIndexApplication->subPeriodeTriwulanOptions(),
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
        $data = $this->reportSectorIndexRecapApplication->fetch($request);
        
        $response = [
            'data' => (new ReportRecapDetailCollection($data->items))->additional(['meta' => $data->meta]),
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

        $response = [
            'data' => (new ReportBudgetDetailCollection($data->items))->additional(['meta' => $data->meta]),
            'total' => (new ReportBudgetTotalResource($data->items)),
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
            'data' => (new ReportStakeholderDetailCollection($data->items))->additional(['meta' => $data->meta]),
            'yearList' => $this->reportStakeholderIndexBudgetApplication->yearOptions(),
            'batchList' => $this->reportStakeholderIndexBudgetApplication->phaseOptions(),
        ];

        return Inertia::render('Reports/Stakeholder/Budget', $response);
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

        $data = [
            'year' => getValueOrDefault($request->year, [], 0),
            'periode' => getValueOrDefault($request->batch, [], 0),
            'subperiode' => getValueOrDefault($request->sub_batch, [], 0),
            'data' => $sector,
        ];
        
        $pdf = App::make('dompdf.wrapper');
        $pdf->loadView('report', ['data' => $data])->setPaper('a3', 'landscape');
        
        $now = Carbon::now()->format("d-m-Y");
        $timenow = time();
        return $pdf->stream("laporan_{$now}_{$timenow}.pdf");
    }
}
