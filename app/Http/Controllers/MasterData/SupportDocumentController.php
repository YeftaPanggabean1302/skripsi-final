<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Requests\DataTableRequest;
use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use App\Http\Controllers\Controller;
use App\Domain\MasterData\Enums\SupportDocumentModuleEnum;
use App\Domain\MasterData\Services\SupportDocumentService;
use App\Http\Requests\MasterData\SupportDocumentCreateRequest;
use App\Http\Requests\MasterData\SupportDocumentUpdateRequest;
use App\Domain\MasterData\Applications\SupportDocumentCrudApplication;
use App\Domain\MasterData\Applications\SupportDocumentIndexApplication;

class SupportDocumentController extends Controller
{
    public function __construct(
        public SupportDocumentIndexApplication $supportDocumentIndexApplication,
        public SupportDocumentCrudApplication $supportDocumentCrudApplication,
        public SupportDocumentService $supportDocumentService,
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
        $data = $this->supportDocumentIndexApplication->fetch($request);
        $props = [
            'data' => $data,
            'moduleOptions' => SupportDocumentModuleEnum::getValues(),
        ];

        return Inertia::render('MasterData/SupportDocuments/Index', $props);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        $props = [
            'moduleOptions' => SupportDocumentModuleEnum::getValues(),
        ];

        return Inertia::render('MasterData/SupportDocuments/FormSupportDocument', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $data = $this->supportDocumentCrudApplication->find($id);
        $props = [
            'data' => $data,
            'moduleOptions' => SupportDocumentModuleEnum::getValues(),
            'isUpdate' => true
        ];

        return Inertia::render('MasterData/SupportDocuments/FormSupportDocument', $props);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $data = $this->supportDocumentCrudApplication->find($id);
        $props = [
            'data' => [
                ...$data->toArray(),
                ...$this->supportDocumentService->formatUsers($data)
            ],
        ];

        return Inertia::render('MasterData/SupportDocuments/Detail', $props);
    }

    /**
     * Action create new data
     *
     * @param SupportDocumentCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(SupportDocumentCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->supportDocumentCrudApplication->create($request);

        if ($request->createmore !== 'false') {
            return ApplicationLayer::responseSuccess('/support-documents', 'Data dokumen pendukung berhasil di tambahkan');
        }

        return ApplicationLayer::responseSuccess('/support-documents', 'Data dokumen pendukung berhasil di tambahkan');
    }

    /**
     * Action update with existing data
     *
     * @param SupportDocumentUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(SupportDocumentUpdateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->supportDocumentCrudApplication->update($id, $request);
        return ApplicationLayer::responseSuccess('/support-documents', 'Data dokumen pendukung berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->supportDocumentCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/support-documents', 'Data dokumen pendukung berhasil di hapus');
    }
}
