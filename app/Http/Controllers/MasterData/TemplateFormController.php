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
use App\Http\Resources\MasterData\TemplateForm\IndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class TemplateFormController extends Controller
{
    public function __construct(
        private readonly TemplateFormIndexApplication $templateFormIndexApplication,
        private readonly TemplateFormCrudApplication  $templateFormCrudApplication,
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
        $data = $this->templateFormIndexApplication->fetch($request);

        return Inertia::render('MasterData/TemplateForms/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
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
            'template_form_options' => convertToSelectOptions(TemplateFormNameType::getValues()),
            'file_version' => 1,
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
        $template_form = $this->templateFormCrudApplication->find($id);

        return Inertia::render('MasterData/TemplateForms/FormTemplateForm', [
            'isUpdate' => true,
            'data' => new EditResource($template_form),
            'file_version' => $template_form->attachments()->count() + 1,
        ]);
    }

    /**
     * Fungsi untuk aksi tambah data
     *
     * @param TemplateFormCreateRequest $request
     * @return Redirector|RedirectResponse
     */
    public function store(TemplateFormCreateRequest $request): Redirector|RedirectResponse
    {
        $this->templateFormCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/template-forms', 'Data template form berhasil di tambahkan');
    }

    /**
     * Fungsi untuk aksi perbaharui data
     *
     * @param TemplateFormUpdateRequest $request
     * @param integer $id
     * @return Redirector|RedirectResponse
     */
    public function update(TemplateFormUpdateRequest $request, int $id): Redirector|RedirectResponse
    {
        $this->templateFormCrudApplication->update($request, $id);

        return ApplicationLayer::responseSuccess('/template-forms', 'Data template form berhasil di tambahkan');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function delete(int $id): Redirector|RedirectResponse
    {
        $this->templateFormCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/template-forms', 'Data template form berhasil di hapus');
    }
}
