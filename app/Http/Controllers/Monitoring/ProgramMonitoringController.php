<?php

namespace App\Http\Controllers\Monitoring;

use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\Monitoring\Applications\ProgramMonitoringCrudApplication;
use App\Domain\Monitoring\Applications\ProgramMonitoringIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Monitoring\ProgramMonitoring\FormCreateRequest;
use App\Http\Requests\Monitoring\ProgramMonitoring\FormUpdateRequest;
use App\Http\Resources\Monitoring\ProgramMonitoring\DetailResource;
use App\Http\Resources\Monitoring\ProgramMonitoring\EditResource;
use App\Http\Resources\Monitoring\ProgramMonitoring\IndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class ProgramMonitoringController extends Controller
{
    public function __construct(
        private readonly ProgramMonitoringIndexApplication $programMonitoringIndexApplication,
        private readonly ProgramMonitoringCrudApplication  $programMonitoringCrudApplication,
    ) {
    }

    /**
     * Show index page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request)
    {
        $data = $this->programMonitoringIndexApplication->fetch($request);

        return Inertia::render('ProgramMonitoring/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create()
    {
        $template = $this->programMonitoringCrudApplication->getFileLinkTemplateForm();

        return Inertia::render('ProgramMonitoring/Create', ['template' => $template]);
    }

    /**
     * Show detail page by ID
     *
     * @param int $id
     * @return Response
     */
    public function show($id)
    {
        $data = $this->programMonitoringCrudApplication->find((int) $id);

        return Inertia::render('ProgramMonitoring/Detail', [
            'data' => new DetailResource($data),
        ]);
    }

    /**
     * Show edit page by ID
     *
     * @param int $id
     * @return Response
     */
    public function edit($id)
    {
        $data = $this->programMonitoringCrudApplication->find((int) $id);

        return Inertia::render('ProgramMonitoring/Edit', [
            'data' => new EditResource($data),
            'download_template_program_monioring' => getFileLinkTemplateForm(TemplateFormNameType::PROGRAM_MONITORING_EVALUATION),
        ]);
    }

    /**
     * Action create data
     *
     * @param FormCreateRequest $request
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function store(FormCreateRequest $request)
    {
        $data = $this->programMonitoringCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/program-monitorings/{$data->id}", 'Pemantauan program berhasil dibuat');
    }

    /**
     * Action update data by ID
     *
     * @param FormUpdateRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function update(FormUpdateRequest $request, $id)
    {
        $id = (int) $id;
        $this->programMonitoringCrudApplication->update(
            $this->programMonitoringCrudApplication->find($id),
            $request->validated()
        );

        return ApplicationLayer::responseSuccess("/program-monitorings/{$id}", 'Pemantauan program berhasil diperbaharui');
    }

    /**
     * Action delete data
     *
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function delete($id)
    {
        $this->programMonitoringCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess("/program-monitorings", 'Pemantauan program berhasil dihapus');
    }
}
