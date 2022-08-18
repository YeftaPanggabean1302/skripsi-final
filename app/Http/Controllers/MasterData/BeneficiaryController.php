<?php

namespace App\Http\Controllers\MasterData;

use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;
use App\Shareds\ApplicationLayer;
use App\Http\Controllers\Controller;
use App\Domain\MasterData\Services\BeneficiaryService;
use App\Http\Requests\MasterData\BeneficiaryCreateRequest;
use App\Http\Requests\MasterData\BeneficiaryUpdateRequest;
use App\Domain\MasterData\Applications\BeneficiaryCrudApplication;
use App\Domain\MasterData\Applications\BeneficiaryIndexApplication;
use App\Domain\MasterData\Models\BeneficiaryDocuments;
use App\Http\Resources\MasterData\TemplateForm\BeneficiaryDocumentCollection;

class BeneficiaryController extends Controller
{
    public function __construct(
        public BeneficiaryIndexApplication $beneficiaryIndexApplication,
        public BeneficiaryCrudApplication $beneficiaryCrudApplication,
        public BeneficiaryService $beneficiaryService,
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
        $data = $this->beneficiaryIndexApplication->fetch($request);
        $props = [
            'data' => $data,
        ];

        return Inertia::render('MasterData/Beneficiaries/Index', $props);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        $props = [
            'beneficiaryDocuments' => new BeneficiaryDocumentCollection($this->beneficiaryService->beneficiaryDocument),
        ];

        return Inertia::render('MasterData/Beneficiariess/formBeneficiary', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $data = $this->beneficiaryCrudApplication->find($id);
        $props = [
            'data' => $data,
            'beneficiaryDocuments' => new BeneficiaryDocumentCollection($this->beneficiaryService->beneficiaryDocument),
        ];

        return Inertia::render('MasterData/Beneficiaries/formBeneficiary', $props);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $data = $this->beneficiaryCrudApplication->find($id);
        $documents = BeneficiaryDocuments::where('beneficiary_id', $id)->get();
        $props = [
            'data' => [
                ...$data->toArray(),
                ...$this->beneficiaryService->formatUsers($data)
            ],
            'beneficiaryDocuments' => new BeneficiaryDocumentCollection($documents),
        ];

        return Inertia::render('MasterData/Beneficiaries/Show', $props);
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

        return ApplicationLayer::responseSuccess('/Beneficiaries', 'Data penerima bantuan di tambahkan');
    }

    /**
     * Action update with existing data
     *
     * @param BeneficiaryUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(BeneficiaryUpdateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->beneficiaryCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess('/Beneficiaries', 'Data penerima bantuan berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->beneficiaryCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/Beneficiaries', 'Data penerima bantuan berhasil di hapus');
    }
}
