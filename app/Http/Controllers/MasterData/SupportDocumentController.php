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
    ) {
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
    public function edit($id): Response
    {
        $data = $this->supportDocumentCrudApplication->find((int) $id);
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
    public function show($id): Response
    {
        $data = $this->supportDocumentCrudApplication->find((int) $id);
        $props = [
            'data' => [
                ...$data->toArray(),
                ...$this->supportDocumentService->formatUsers($data),
                ...['inUsed' => $data->beneficiaryDocument()->exists()]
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
    public function update(SupportDocumentUpdateRequest $request, $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->supportDocumentCrudApplication->update((int) $id, $request);
        return ApplicationLayer::responseSuccess('/support-documents', 'Data dokumen pendukung berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete($id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->supportDocumentCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess('/support-documents', 'Data dokumen pendukung berhasil di hapus');
    }
}
