<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\MasterData\Services\SupportDocumentService;
use App\Http\Resources\MasterData\SupportDocument\SupportDocumentResource;
use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Routing\Redirector;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use App\Domain\Transaction\Models\Pks;
use App\Http\Requests\DataTableRequest;
use App\Domain\ActivityLog\Services\PksLogService;
use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\BeneficiaryService;
use App\Http\Resources\Transaction\DraftPks\EditResource;
use App\Http\Resources\Transaction\DraftPks\DetailResource;
use App\Http\Resources\Transaction\DraftPks\IndexCollection;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Http\Requests\Transaction\DraftPks\FormCreateRequest;
use App\Http\Requests\Transaction\DraftPks\FormUpdateRequest;
use App\Http\Requests\Transaction\DraftPks\FormAutosaveRequest;
use App\Domain\Transaction\Applications\DraftPksCrudApplication;
use App\Domain\Transaction\Applications\DraftPksIndexApplication;
use App\Http\Resources\Transaction\DraftPks\Beneficiary\BeneficiaryDocumentCollection;

class DraftPksController extends Controller
{
    public function __construct(
        private readonly DraftPksIndexApplication $draftPksIndexApplication,
        private readonly DraftPksCrudApplication  $draftPksCrudApplication,
        private readonly ProposalCrudApplication  $proposalCrudApplication,
        private readonly PksLogService            $pksLogService,
        private readonly BeneficiaryService       $beneficiaryService,
        private readonly SupportDocumentService   $supportDocumentService,
    ) {
    }

    /**
     * Menampilkan halaman index
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request): Response
    {
        $data = $this->draftPksIndexApplication->fetch($request);

        return Inertia::render('DraftPks/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
            'draft_pks_status_options' => convertToSelectOptions(DraftPksStatusEnum::getValues()),
        ]);
    }

    /**
     * Menampilkan halaman form tambah
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function create(DataTableRequest $request): Response
    {
        $proposal = $request->query('proposal_id') ? $this->proposalCrudApplication->find($request->query('proposal_id')) : null;
        $list_beneficiary_documents = $this->draftPksIndexApplication->fetchBeneficiaryDocumentsByProposalId($request, $request->query('proposal_id'));

        return Inertia::render('DraftPks/Create', [
            'list_beneficiary_documents' => (new BeneficiaryDocumentCollection($list_beneficiary_documents->items))->additional(['meta' => $list_beneficiary_documents->meta]),
            'beneficiary_company_name' => $proposal?->beneficiary?->company_name,
            'beneficiary_id' => $proposal?->beneficiary?->id,
            'download_template_pks' => getFileLinkTemplateForm(TemplateFormNameType::PKS),
        ]);
    }

    /**
     * Menampilkan halaman detail
     *
     * @param DataTableRequest $request
     * @param int $id
     * @return Response
     */
    public function show(DataTableRequest $request, $id): Response
    {
        $id = (int) $id;
        $draftPks = $this->draftPksCrudApplication->find($id);
        $list_beneficiary_documents = $this->draftPksIndexApplication->fetchBeneficiaryDocumentsByProposalId(
            $request,
            $draftPks->proposal_id,
            $draftPks->beneficiaryDocuments()->pluck('beneficiary_document_id')->toArray(),
            true
        );

        return Inertia::render('DraftPks/Detail', [
            'data' => new DetailResource($draftPks),
            'list_beneficiary_documents' => (new BeneficiaryDocumentCollection($list_beneficiary_documents->items))
                ->additional(['meta' => $list_beneficiary_documents->meta]),
            'logs' => $this->pksLogService->getPksLogs($id),
            'attachmentLogs' => $this->pksLogService->getPksAttachmentsHistory($id),
        ]);
    }

    /**
     * Menampilkan halaman form edit
     *
     * @param DataTableRequest $request
     * @param int $id
     * @return Response
     */
    public function edit(DataTableRequest $request, $id): Response
    {
        $draftPks = $this->draftPksCrudApplication->find((int) $id);
        abort_if($draftPks->status !== DraftPksStatusEnum::DRAFT, 404);

        $proposal = $request->query('proposal_id') ? $this->proposalCrudApplication->find($request->query('proposal_id')) : $draftPks->proposal;
        $list_beneficiary_documents = $this->draftPksIndexApplication->fetchBeneficiaryDocumentsByProposalId($request, $proposal->id ?? null);
        if (Pks::where('proposal_id', $draftPks->proposal_id)->where('status', DraftPksStatusEnum::LEGAL_REVIEW_REQUEST)->exists()) {
            $list_beneficiary_documents = new \stdClass();
            $list_beneficiary_documents->items = [];
            $list_beneficiary_documents->meta = ['page' => 0, 'perPage' => 0, 'total' => 0];
        }

        return Inertia::render('DraftPks/Edit', [
            'data' => new EditResource($draftPks),
            'list_beneficiary_documents' => (new BeneficiaryDocumentCollection($list_beneficiary_documents->items))->additional(['meta' => $list_beneficiary_documents->meta]),
            'beneficiary_company_name' => $proposal?->beneficiary?->company_name,
            'beneficiary_id' => $proposal?->beneficiary?->id,
            'download_template_pks' => getFileLinkTemplateForm(TemplateFormNameType::PKS),
        ]);
    }

    /**
     * Aksi create data baru
     *
     * @param FormCreateRequest $request
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function store(FormCreateRequest $request): RedirectResponse|Redirector
    {
        $draftPks = $this->draftPksCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/draft-pks/{$draftPks->id}", 'Draft PKS berhasil dibuat');
    }

    public function autosave(FormAutosaveRequest $request): JsonResponse
    {
        $data = $this->draftPksCrudApplication->createOrUpdateAutosave($request->validated());
        return ApplicationLayer::responseJsonSuccess((new DetailResource($data))->toArray($request));
    }

    public function createAutosave(DataTableRequest $request, $id): Response
    {
        $draftPks = $this->draftPksCrudApplication->find((int) $id);
        abort_if($draftPks->status !== DraftPksStatusEnum::DRAFT, 404);

        $proposal = $request->query('proposal_id') ? $this->proposalCrudApplication->find($request->query('proposal_id')) : $draftPks->proposal;
        $list_beneficiary_documents = $this->draftPksIndexApplication->fetchBeneficiaryDocumentsByProposalId($request, $proposal->id ?? null);

        return Inertia::render('DraftPks/CreateAutosave', [
            'data' => new EditResource($draftPks),
            'list_beneficiary_documents' => (new BeneficiaryDocumentCollection($list_beneficiary_documents->items))->additional(['meta' => $list_beneficiary_documents->meta]),
            'beneficiary_company_name' => $proposal?->beneficiary?->company_name,
            'beneficiary_id' => $proposal?->beneficiary?->id,
            'download_template_pks' => getFileLinkTemplateForm(TemplateFormNameType::PKS),
        ]);
    }

    /**
     * Aksi update data
     *
     * @param FormUpdateRequest $request
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function update(FormUpdateRequest $request, $id): Redirector|RedirectResponse
    {
        $id = (int) $id;

        $this->draftPksCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/draft-pks/{$id}", 'Draft PKS berhasil diperbaharui');
    }

    /**
     * Action delete data
     *
     * @param integer $id
     * @return Redirector|RedirectResponse
     */
    public function delete($id): Redirector|RedirectResponse
    {
        $id = (int) $id;
        $draftPks = $this->draftPksCrudApplication->find($id);
        abort_if($draftPks->status !== DraftPksStatusEnum::DRAFT, 404);
        $this->draftPksCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess("/draft-pks", 'Draft PKS berhasil dihapus');
    }

    /**
     * Render form add document
     *
     * @param integer $id
     * @return Response
     */
    public function addDocument($beneficiary_id): Response
    {
        $beneficiary_id = (int) $beneficiary_id;
        $this->beneficiaryService->findById($beneficiary_id);

        $props = [
            'supportDocument' => $this->beneficiaryService->getUnselectedSupportDocument($beneficiary_id),
            'beneficiaryId' => $beneficiary_id
        ];

        return Inertia::render('MasterData/Beneficiaries/Documents/FormBeneficiaryDocument', $props);
    }

    /**
     * Render form edit document
     *
     * @param string $beneficiary_id
     * @param string $document_id
     * @return Response
     */
    public function editDocument($beneficiary_id, $document_id): Response
    {
        $beneficiary_id = (int) $beneficiary_id;
        $this->beneficiaryService->findById($beneficiary_id);
        $supportDocument = $this->supportDocumentService->findById((int) $document_id);

        return Inertia::render('MasterData/Beneficiaries/Documents/Edit', [
            'supportDocument' => new SupportDocumentResource($supportDocument),
            'beneficiaryId' => $beneficiary_id
        ]);
    }
}
