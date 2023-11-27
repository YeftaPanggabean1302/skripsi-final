<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Requests\MasterData\BeneficiaryDocumentUpdateRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use App\Http\Controllers\Controller;
use App\Domain\MasterData\Services\BeneficiaryService;
use App\Http\Requests\MasterData\BeneficiaryCreateRequest;
use App\Http\Requests\MasterData\BeneficiaryUpdateRequest;
use App\Domain\MasterData\Applications\BeneficiaryCrudApplication;
use App\Domain\MasterData\Applications\BeneficiaryDocumentCrudApplication;
use App\Http\Requests\MasterData\BeneficiaryDocumentCreateRequest;
use App\Domain\MasterData\Applications\BeneficiaryIndexApplication;
use App\Http\Resources\MasterData\Beneficiary\BeneficiaryDocumentCollection;
use App\Http\Requests\DataTableRequest;

class BeneficiaryController extends Controller
{
    public function __construct(
        public BeneficiaryIndexApplication $beneficiaryIndexApplication,
        public BeneficiaryCrudApplication $beneficiaryCrudApplication,
        public BeneficiaryDocumentCrudApplication $beneficiaryDocumentCrudApplication,
        public BeneficiaryService $beneficiaryService,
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
        return Inertia::render('MasterData/Beneficiaries/Index', [
            'data' => $this->beneficiaryIndexApplication->fetch($request),
            'company_name_options' => $this->beneficiaryIndexApplication->companyNameOptions(),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('MasterData/Beneficiaries/FormBeneficiary');
    }

    /**
     * Show create beneficiary document page
     *
     * @param int $id
     * @return Response
     */
    public function createDocument($id): Response
    {
        $id = (int) $id;
        $this->beneficiaryService->findById($id);

        $props = [
            'supportDocument' => $this->beneficiaryService->getUnselectedSupportDocument($id),
            'beneficiaryId' => $id,
        ];

        return Inertia::render('MasterData/Beneficiaries/Documents/FormBeneficiaryDocument', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit($id): Response
    {
        $beneficiary = $this->beneficiaryCrudApplication->find((int) $id);
        $props = [
            'data' => $beneficiary,
            'beneficiaryDocuments' => new BeneficiaryDocumentCollection($this->beneficiaryService->getDocuments($beneficiary->id)),
            'isUpdate' => true
        ];

        return Inertia::render('MasterData/Beneficiaries/FormBeneficiary', $props);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show($id): Response
    {
        $beneficiary = $this->beneficiaryCrudApplication->find((int) $id);
        $props = [
            'data' => [
                ...$beneficiary->toArray(),
                ...$this->beneficiaryService->formatUsers($beneficiary),
                ...['inUsed' => $beneficiary->proposals()->exists()]
            ],
            'beneficiaryDocuments' => new BeneficiaryDocumentCollection($this->beneficiaryService->getDocuments($beneficiary->id)),
        ];

        return Inertia::render('MasterData/Beneficiaries/Detail', $props);
    }

    /**
     * Action create new data
     *
     * @param BeneficiaryCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(BeneficiaryCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->beneficiaryCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/beneficiaries', 'Data penerima bantuan berhasil di tambahkan');
    }

    /**
     * Fungsi untuk aksi tambah data dokumen penerima bantuan
     *
     * @param BeneficiaryDocumentCreateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function storeDocument(BeneficiaryDocumentCreateRequest $request, $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $id = (int) $id;
        $this->beneficiaryDocumentCrudApplication->create($request, $id);

        if($request->get('draft_pks_id')) {
            return ApplicationLayer::responseSuccess("/draft-pks/update/{$request->get('draft_pks_id')}", 'Data dokumen penerima bantuan berhasil di tambahkan');
        } else if ($request->get('pks_id')) {
            return ApplicationLayer::responseSuccess("/pks/{$request->get('pks_id')}", 'Data dokumen penerima bantuan berhasil di tambahkan');
        } else if ($request->get('spm_id')) {
            return ApplicationLayer::responseSuccess("/spm/update/{$request->get('spm_id')}", 'Data dokumen penerima bantuan berhasil di tambahkan');
        }

        return ApplicationLayer::responseSuccess("/beneficiaries/{$id}", 'Data dokumen penerima bantuan berhasil di tambahkan');
    }

    /**
     * Fungsi untuk aksi update data dokumen penerima bantuan
     *
     * @param BeneficiaryDocumentUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function updateDocument(BeneficiaryDocumentUpdateRequest $request, $id, $document_id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->beneficiaryDocumentCrudApplication->updateDocument($request, $document_id);

        $route = null;
        if($request->get('draft_pks_id')) {
            $route = "/draft-pks/update/{$request->get('draft_pks_id')}";
        } else if ($request->get('pks_id')) {
            $route = "/pks/{$request->get('pks_id')}";
        } else if ($request->get('spm_id')) {
            $route = "/spm/update/{$request->get('spm_id')}";
        }

        return ApplicationLayer::responseSuccess($route, 'Data dokumen penerima bantuan berhasil di perbaharui');
    }

    /**
     * Fungsi untuk aksi hapus data dokumen penerima bantuan
     *
     * @param Request $request
     * @param int $id
     * @param int $document_id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function detachDocument(Request $request, $id, $document_id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->beneficiaryDocumentCrudApplication->detachDocument($request);

        $route = null;
        if($request->get('draft_pks_id')) {
            $route = "/draft-pks/update/{$request->get('draft_pks_id')}";
        } else if ($request->get('pks_id')) {
            $route = "/pks/{$request->get('pks_id')}";
        } else if ($request->get('spm_id')) {
            $route = "/spm/update/{$request->get('spm_id')}";
        }

        return ApplicationLayer::responseSuccess($route, 'Data dokumen penerima bantuan berhasil di hapus');
    }

    /**
     * Action update with existing data
     *
     * @param BeneficiaryUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(BeneficiaryUpdateRequest $request, $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->beneficiaryCrudApplication->update((int) $id, $request);

        return ApplicationLayer::responseSuccess('/beneficiaries', 'Data penerima bantuan berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete($id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->beneficiaryCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess('/beneficiaries', 'Data penerima bantuan berhasil di hapus');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @param int $id_document
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function deleteDocument($id, $id_document): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->beneficiaryDocumentCrudApplication->delete((int) $id_document);

        return ApplicationLayer::responseSuccess('beneficiaries/' . (int) $id, 'Data dokumen penerima bantuan berhasil di hapus');
    }
}
