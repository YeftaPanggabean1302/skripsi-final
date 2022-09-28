<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Transaction\Applications\DraftPksCrudApplication;
use App\Domain\Transaction\Applications\DraftPksIndexApplication;
use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Transaction\DraftPks\FormCreateRequest;
use App\Http\Requests\Transaction\DraftPks\FormUpdateRequest;
use App\Http\Resources\Transaction\DraftPks\Beneficiary\SupportDocumentCollection;
use App\Http\Resources\Transaction\DraftPks\DetailResource;
use App\Http\Resources\Transaction\DraftPks\EditResource;
use App\Http\Resources\Transaction\DraftPks\IndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class DraftPksController extends Controller
{
    public function __construct(
        private readonly DraftPksIndexApplication $draftPksIndexApplication,
        private readonly DraftPksCrudApplication  $draftPksCrudApplication,
        private readonly ProposalCrudApplication  $proposalCrudApplication,
    )
    {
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
        ]);
    }

    /**
     * Menampilkan halaman form tambah
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('DraftPks/Create');
    }

    /**
     * Menampilkan halaman detail
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $draftPks = $this->draftPksCrudApplication->find($id);

        return Inertia::render('DraftPks/Detail', [
            'data' => new DetailResource($draftPks),
        ]);
    }

    /**
     * Menampilkan halaman form edit
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $draftPks = $this->draftPksCrudApplication->find($id);
        abort_if($draftPks->status !== DraftPksStatusEnum::DRAFT, 404);

        return Inertia::render('DraftPks/Edit', [
            'data' => new EditResource($draftPks),
        ]);
    }

    /**
     * API POST proposal detail
     *
     * @param int $id
     * @return JsonResponse
     */
    public function proposalDetail(int $id): JsonResponse
    {
        $proposal = $this->proposalCrudApplication->find($id);

        return ApplicationLayer::responseJsonSuccess([
            'beneficiary_company_name' => $proposal->beneficiary->company_name,
            'support_documents' => new SupportDocumentCollection($proposal->beneficiary->beneficiaryDocument())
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

    /**
     * Aksi update data
     *
     * @param FormUpdateRequest $request
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function update(FormUpdateRequest $request, int $id): Redirector|RedirectResponse
    {
        $this->draftPksCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/draft-pks/{$id}", 'Draft PKS berhasil diperbaharui');
    }
}
