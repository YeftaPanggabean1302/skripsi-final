<?php

namespace App\Http\Controllers\MasterData;

use App\Domain\MasterData\Applications\SectorCrudApplication;
use App\Domain\MasterData\Applications\SectorIndexApplication;
use App\Domain\MasterData\Services\SectorService;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\MasterData\SectorCreateRequest;
use App\Http\Requests\MasterData\SectorUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class SectorController extends Controller
{
    public function __construct(
        public SectorIndexApplication $sectorIndexApplication,
        public SectorCrudApplication $sectorCrudApplication,
        public SectorService $sectorService,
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
    public function edit($id): Response
    {
        return Inertia::render('MasterData/Sectors/Edit', [
            'data' => $this->sectorCrudApplication->find((int) $id),
        ]);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show($id): Response
    {
        $data = $this->sectorCrudApplication->find((int) $id);

        return Inertia::render('MasterData/Sectors/Show', [
            'data' => [
                ...$data->toArray(),
                ...['inUsed' => $data->proposals()->exists()]
            ],
        ]);
    }

    /**
     * Action create new data
     *
     * @param SectorCreateRequest $request
     * @return Redirector|RedirectResponse
     */
    public function store(SectorCreateRequest $request): Redirector|RedirectResponse
    {
        $this->sectorCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/sectors', 'Data sektor berhasil di tambahkan');
    }

    /**
     * Action update with existing data
     *
     * @param SectorUpdateRequest $request
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function update(SectorUpdateRequest $request, $id): Redirector|RedirectResponse
    {
        $this->sectorCrudApplication->update((int) $id, $request);

        return ApplicationLayer::responseSuccess('/sectors', 'Data sektor berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function delete($id): Redirector|RedirectResponse
    {
        $this->sectorCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess('/sectors', 'Data sektor berhasil di hapus');
    }
}
