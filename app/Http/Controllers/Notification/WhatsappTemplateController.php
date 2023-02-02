<?php

namespace App\Http\Controllers\Notification;

use App\Domain\Whatsapp\Applications\WhatsappTemplateCrudApplication;
use App\Domain\Whatsapp\Applications\WhatsappTemplateIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Notification\WhatsappTemplate\FormCreateRequest;
use App\Http\Requests\Notification\WhatsappTemplate\FormUpdateRequest;
use App\Http\Resources\Notification\WhatsappTemplate\IndexCollection;
use App\Http\Resources\Notification\WhatsappTemplate\IndexResource;
use App\Shareds\ApplicationLayer;
use Inertia\Inertia;

class WhatsappTemplateController extends Controller
{
    public function __construct(
        private readonly WhatsappTemplateCrudApplication $whatsappTemplateCrudApplication,
        private readonly WhatsappTemplateIndexApplication $whatsappTemplateIndexApplication,
    ) {
    }

    /**
     * Show index page
     *
     * @param DataTableRequest $request
     * @return \Inertia\Response
     */
    public function index(DataTableRequest $request)
    {
        $data = $this->whatsappTemplateIndexApplication->fetch($request);

        return Inertia::render('MasterData/WhatsappTemplate/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
        ]);
    }

    /**
     * Show create page
     *
     * @return \Inertia\Response
     */
    public function create()
    {
        return Inertia::render('MasterData/WhatsappTemplate/Create');
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return \Inertia\Response
     */
    public function show($id)
    {
        $data = $this->whatsappTemplateCrudApplication->findById((int) $id);

        return Inertia::render('MasterData/WhatsappTemplate/Detail', [
            'data' => new IndexResource($data),
        ]);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return \Inertia\Response
     */
    public function edit($id)
    {
        $data = $this->whatsappTemplateCrudApplication->findById((int) $id);

        return Inertia::render('MasterData/WhatsappTemplate/Edit', [
            'data' => new IndexResource($data),
        ]);
    }

    /**
     * Action create request
     *
     * @param FormCreateRequest $request
     * @return \Illuminate\Http\RedirectResponse|\Illuminate\Routing\Redirector
     */
    public function store(FormCreateRequest $request)
    {
        $data = $this->whatsappTemplateCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/whatsapp-templates/{$data->id}", 'Data whatsapp template berhasil ditambahkan');
    }

    /**
     * Action update request
     *
     * @param FormUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Http\RedirectResponse|\Illuminate\Routing\Redirector
     * @throws \Throwable
     */
    public function update(FormUpdateRequest $request, $id)
    {
        $id = (int) $id;
        $this->whatsappTemplateCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/whatsapp-templates/{$id}", 'Data whatsapp template berhasil perbaharui');
    }
}
