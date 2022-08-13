<?php

namespace App\Http\Controllers\MasterData;

use App\Domain\MasterData\Applications\TemplateFormCrudApplication;
use App\Domain\MasterData\Applications\TemplateFormIndexApplication;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Resources\MasterData\TemplateForm\ShowResource;
use Illuminate\Http\Request;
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
        $data = new ShowResource($this->templateFormCrudApplication->show($id));

        return Inertia::render('MasterData/TemplateForms/Show', [
            'data' => $data
        ]);
    }

    public function store(Request $request)
    {
        //
    }

    public function update(Request $request, int $id)
    {
        //
    }

    public function delete(int $id)
    {
        //
    }
}
