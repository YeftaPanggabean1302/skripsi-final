<?php

namespace App\Http\Controllers\MasterData;

use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;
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
        public SupportDocumentIndexApplication $SupportDocumentIndexApplication,
        public SupportDocumentCrudApplication $SupportDocumentCrudApplication,
        public SupportDocumentService $SupportDocumentService,
    )
    {
    }

    /**
     * Show index page
     *
     * @param Request $request
     * @return Response
     */
    public function index(Request $request): Response
    {
        $data = $this->SupportDocumentIndexApplication->fetch($request);
        $props = [
            'data' => $data,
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

        return Inertia::render('MasterData/SupportDocuments/formSupportDocument', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $data = $this->SupportDocumentCrudApplication->find($id);
        $props = [
            'data' => $data,
            'moduleOptions' => SupportDocumentModuleEnum::getValues(),
        ];

        return Inertia::render('MasterData/SupportDocuments/formSupportDocument', $props);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $data = $this->SupportDocumentCrudApplication->find($id);

        return Inertia::render('MasterData/SupportDocuments/Show', [
            'data' => [
                ...$data->toArray(),
                ...$this->SupportDocumentService->formatUsers($data)
            ],
        ]);
    }

    /**
     * Action create new data
     *
     * @param SupportDocumentCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(SupportDocumentCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->SupportDocumentCrudApplication->create($request);

        if ($request->createmore !== 'false') {
            return ApplicationLayer::responseSuccess('/SupportDocuments/create', 'Data dokumen pendukung berhasil di tambahkan');
        }

        return ApplicationLayer::responseSuccess('/SupportDocuments', 'Data dokumen pendukung berhasil di tambahkan');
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
        $this->SupportDocumentCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess('/SupportDocuments', 'Data dokumen pendukung berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->SupportDocumentCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/SupportDocuments', 'Data dokumen pendukung berhasil di hapus');
    }
}
