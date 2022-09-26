<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Transaction\Applications\PksCrudApplication;
use App\Domain\Transaction\Applications\PksIndexApplication;
use App\Domain\Transaction\Enums\PksStatusEnum;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Transaction\PKS\FormCreateRequest;
use App\Http\Requests\Transaction\PKS\FormUpdateRequest;
use App\Http\Resources\Transaction\Pks\Beneficiary\SupportDocumentCollection;
use App\Http\Resources\Transaction\Pks\DetailResource;
use App\Http\Resources\Transaction\Pks\EditResource;
use App\Http\Resources\Transaction\Pks\IndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class PksController extends Controller
{
    public function __construct(
        private readonly PksIndexApplication $pksIndexApplication,
        private readonly PksCrudApplication $pksCrudApplication,
        private readonly ProposalCrudApplication $proposalCrudApplication,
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
        $data = $this->pksIndexApplication->fetch($request);

        return Inertia::render('PKS/Index', [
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
        return Inertia::render('PKS/Create');
    }

    /**
     * Menampilkan halaman detail
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $pks = $this->pksCrudApplication->find($id);

        return Inertia::render('PKS/Detail', [
            'data' => new DetailResource($pks),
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
        $pks = $this->pksCrudApplication->find($id);
        abort_if($pks->status !== PksStatusEnum::DRAFT, 404);

        return Inertia::render('PKS/Edit', [
            'data' => new EditResource($pks),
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
        $pks = $this->pksCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/pks/{$pks->id}", 'Draft PKS berhasil dibuat');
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
        $this->pksCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/pks/{$id}", 'Draft PKS berhasil diperbaharui');
    }
}
