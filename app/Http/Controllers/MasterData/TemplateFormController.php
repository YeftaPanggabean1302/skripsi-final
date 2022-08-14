<?php

namespace App\Http\Controllers\MasterData;

use App\Domain\MasterData\Applications\TemplateFormCrudApplication;
use App\Domain\MasterData\Applications\TemplateFormIndexApplication;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\MasterData\TemplateFormCreateRequest;
use App\Http\Requests\MasterData\TemplateFormUpdateRequest;
use App\Http\Resources\MasterData\TemplateForm\DetailResource;
use App\Http\Resources\MasterData\TemplateForm\EditResource;
use App\Shareds\ApplicationLayer;
use Inertia\Inertia;
use Inertia\Response;

class TemplateFormController extends Controller
{
    public function __construct(
        private TemplateFormIndexApplication $templateFormIndexApplication,
        private TemplateFormCrudApplication $templateFormCrudApplication,
    )
    {
    }

    /**
     * Show index page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request): Response
    {
        return Inertia::render('MasterData/TemplateForms/Index', [
            'data' => $this->templateFormIndexApplication->fetch($request),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('MasterData/TemplateForms/FormTemplateForm', [
            'templateNames' => TemplateFormNameType::getValues()
        ]);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $data = new DetailResource($this->templateFormCrudApplication->find($id));

        return Inertia::render('MasterData/TemplateForms/Detail', [
            'id' => $id,
            'data' => $data,
        ]);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $data = new EditResource($this->templateFormCrudApplication->find($id));

        return Inertia::render('MasterData/TemplateForms/FormTemplateForm', [
            'isUpdate' => true,
            'data' => $data,
        ]);
    }

    public function store(TemplateFormCreateRequest $request)
    {
        $this->templateFormCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/template-forms', 'Data template form berhasil di tambahkan');
    }

    public function update(TemplateFormUpdateRequest $request, int $id)
    {
        $this->templateFormCrudApplication->update($request, $id);

        return ApplicationLayer::responseSuccess('/template-forms', 'Data template form berhasil di tambahkan');
    }

    public function delete(int $id)
    {
        //
    }
}
