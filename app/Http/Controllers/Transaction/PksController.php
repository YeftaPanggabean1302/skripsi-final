<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\Transaction\Applications\PksCrudApplication;
use App\Domain\Transaction\Applications\PksIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Resources\Transaction\Pks\DetailResource;
use App\Http\Resources\Transaction\Pks\EditResource;
use App\Http\Resources\Transaction\Pks\IndexCollection;
use Inertia\Inertia;
use Inertia\Response;

class PksController extends Controller
{
    public function __construct(
        private readonly PksIndexApplication $pksIndexApplication,
        private readonly PksCrudApplication $pksCrudApplication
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

        return Inertia::render('Transactions/Pks/Index', [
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
        return Inertia::render('Transactions/Pks/Create');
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

        return Inertia::render('Transactions/Pks/Detail', [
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

        return Inertia::render('Transactions/Pks/Edit', [
            'data' => new EditResource($pks),
        ]);
    }
}
