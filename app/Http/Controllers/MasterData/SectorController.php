<?php

namespace App\Http\Controllers\MasterData;

use App\Domain\MasterData\Applications\SectorCrudApplication;
use App\Domain\MasterData\Applications\SectorIndexApplication;
use App\Domain\MasterData\Services\SectorService;
use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\SectorCreateRequest;
use App\Http\Requests\MasterData\SectorUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SectorController extends Controller
{
    public function __construct(
        public SectorIndexApplication $sectorIndexApplication,
        public SectorCrudApplication $sectorCrudApplication,
        public SectorService $sectorService,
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
        return Inertia::render('MasterData/Sectors/Index', [
            'data' => $this->sectorIndexApplication->fetch($request),
            'year_options' => $this->sectorIndexApplication->yearOptions(),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('MasterData/Sectors/Create');
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $data = $this->sectorCrudApplication->find($id);

        return Inertia::render('MasterData/Sectors/Edit', [
            'data' => $data,
        ]);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $data = $this->sectorCrudApplication->find($id);

        return Inertia::render('MasterData/Sectors/Show', [
            'data' => $data,
        ]);
    }

    /**
     * Action create new data
     *
     * @param SectorCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(SectorCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->sectorCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/sectors', 'Data sektor berhasil di tambahkan');
    }

    /**
     * Action update with existing data
     *
     * @param SectorUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(SectorUpdateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->sectorCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess('/sectors', 'Data sektor berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->sectorCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/sectors', 'Data sektor berhasil di hapus');
    }
}
