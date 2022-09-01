<?php

namespace App\Http\Controllers\MasterData;

use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;
use App\Shareds\ApplicationLayer;
use App\Http\Controllers\Controller;
use App\Domain\MasterData\Models\SupportDocument;
use App\Domain\MasterData\Services\BeneficiaryDocumentService;
use App\Http\Requests\MasterData\BeneficiaryDocumentUpdateRequest;
use App\Domain\MasterData\Applications\BeneficiaryDocumentCrudApplication;
use App\Domain\MasterData\Applications\BeneficiaryDocumentIndexApplication;
use App\Http\Resources\MasterData\Beneficiary\BeneficiaryDocumentCollection;

class BeneficiaryDocumentController extends Controller
{
    public function __construct(
        public BeneficiaryDocumentIndexApplication $beneficiaryDocumentIndexApplication,
        public BeneficiaryDocumentCrudApplication $beneficiaryDocumentCrudApplication,
        public BeneficiaryDocumentService $beneficiaryDocumentService,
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
        $data = $this->beneficiaryDocumentIndexApplication->fetch($request);
        $props = [
            'data' => $data,
        ];

        return Inertia::render('MasterData/BeneficiaryDocuments/Index', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $data = $this->beneficiaryDocumentCrudApplication->find($id);
        $props = [
            'collection' => new BeneficiaryDocumentCollection($data),
            'supportDocument' => SupportDocument::all(),
        ];

        return Inertia::render('MasterData/BeneficiaryDocuments/formBeneficiary', $props);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $data = $this->beneficiaryDocumentCrudApplication->find($id);
        $props = [
            'data' => [
                ...$data->toArray(),
                ...$this->beneficiaryDocumentService->formatUsers($data)
            ],
        ];

        return Inertia::render('MasterData/BeneficiaryDocuments/Show', $props);
    }

    /**
     * Action update with existing data
     *
     * @param BeneficiaryDocumentUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(BeneficiaryDocumentUpdateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->beneficiaryDocumentCrudApplication->update($request, $id);

        return ApplicationLayer::responseSuccess('/beneficiaries-documents', 'Data dokumen penerima bantuan berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id, int $id_document): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->beneficiaryDocumentCrudApplication->delete($id_document);

        return ApplicationLayer::responseSuccess('/beneficiaries' . '/' . $id , 'Data dokumen penerima bantuan berhasil di hapus');
    }
}
