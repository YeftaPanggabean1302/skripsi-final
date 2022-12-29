<?php

namespace App\Http\Controllers\Report;

use App\Domain\Report\Applications\ReportSectorApplication;
use App\Domain\Report\Applications\ReportSectorIndexApplication;
use App\Domain\Report\Applications\ReportSectorIndexBudgetApplication;
use App\Domain\Report\Applications\ReportSectorIndexRecapApplication;
use App\Domain\Report\Applications\ReportStakeholderApplication;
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
        private readonly ReportSectorIndexApplication            $reportSectorIndexApplication,
        private readonly ReportSectorIndexRecapApplication       $reportSectorIndexRecapApplication,
        private readonly ReportSectorIndexBudgetApplication      $reportSectorIndexBudgetApplication,
        private readonly ReportStakeholderIndexBudgetApplication $reportStakeholderIndexBudgetApplication,
        private readonly ReportSectorApplication                 $reportSectorApplication,
        private readonly ReportStakeholderApplication            $reportStakeholderApplication,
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
            'subPeriodList' => $this->reportSectorIndexApplication->subPeriodOptions(),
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
            'year' => $this->reportSectorApplication->getYearFilter(),
            'sub_period' => $this->reportSectorApplication->getSubPeriodFilter(),
            'data' => $sector,
        ];

        $pdf = App::make('dompdf.wrapper');
        $pdf->loadView('report', ['data' => $data])->setPaper('a3', 'landscape');
        $now = Carbon::now()->format("d-m-Y_U");

        return $pdf->stream("laporan_sector_{$now}.pdf");
    }

    /**
     * Download Report As PDF
     *
     * @param DataTableRequest $request
     * @return mixed
     */
    public function downloadStakeholder(DataTableRequest $request)
    {
        $stakeholders = $this->reportStakeholderApplication->queryDownload($request);

        $data = [
            'year' => $request->year ?? '-',
            'data' => $stakeholders,
        ];

        $pdf = App::make('dompdf.wrapper');
        $pdf->loadView('report-stakeholders', ['data' => $data])->setPaper('a3', 'landscape');
        $now = Carbon::now()->format("d-m-Y_U");

        return $pdf->stream("laporan_stakeholder_{$now}.pdf");
    }
}
