<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Transaction\Applications\PksCrudApplication;
use App\Domain\Transaction\Applications\PksIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Resources\Transaction\Pks\DetailResource;
use App\Http\Resources\Transaction\Pks\EditResource;
use App\Http\Resources\Transaction\Pks\IndexCollection;
use App\Shareds\ApplicationLayer;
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

        return Inertia::render('PKS/Edit', [
            'data' => new EditResource($pks),
        ]);
    }

    /**
     * API get proposal detail
     *
     * @param int $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function getProposalDetail(int $id)
    {
        $proposal = $this->proposalCrudApplication->find($id);

        return ApplicationLayer::responseJsonSuccess([
            'data' => new \App\Http\Resources\Proposal\DetailResource($proposal),
        ]);
    }
}
