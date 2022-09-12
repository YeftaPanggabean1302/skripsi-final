<?php

namespace App\Http\Controllers\MasterData;

use App\Domain\MasterData\Applications\StakeholderCrudApplication;
use App\Domain\MasterData\Applications\StakeholderIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Resources\MasterData\Stakeholder\DetailResource;
use App\Http\Resources\MasterData\Stakeholder\EditResource;
use App\Http\Resources\MasterData\Stakeholder\IndexCollection;
use Inertia\Inertia;
use Inertia\Response;

class StakeholderController extends Controller
{
    public function __construct(
        private readonly StakeholderIndexApplication $stakeholderIndexApplication,
        private readonly StakeholderCrudApplication $stakeholderCrudApplication,
    )
    {
    }

    /**
     * Show index page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request): Response
    {
        $data = $this->stakeholderIndexApplication->fetch($request);

        return Inertia::render('MasterData/Stakeholders/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('MasterData/Stakeholders/Create');
    }

    public function store(\Illuminate\Http\Request $request)
    {
        dd($request->all());
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        return Inertia::render('MasterData/Stakeholders/Show', [
            'data' => new DetailResource(
                $this->stakeholderCrudApplication->find($id)
            ),
        ]);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        return Inertia::render('MasterData/Stakeholders/Edit', [
            'data' => new EditResource(
                $this->stakeholderCrudApplication->find($id)
            ),
        ]);
    }

    public function update(\Illuminate\Http\Request $request, int $id)
    {
        dd($request->all());
    }

    public function delete(int $id)
    {
        dd($id);
    }
}
