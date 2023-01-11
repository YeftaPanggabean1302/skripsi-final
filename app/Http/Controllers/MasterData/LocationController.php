<?php

namespace App\Http\Controllers\MasterData;

use App\Domain\MasterData\Applications\LocationCrudApplication;
use App\Domain\MasterData\Applications\LocationIndexApplication;
use App\Domain\MasterData\Enums\LocationRegionEnum;
use App\Domain\MasterData\Services\LocationService;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\MasterData\LocationCreateRequest;
use App\Http\Requests\MasterData\LocationUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class LocationController extends Controller
{
    public function __construct(
        private readonly LocationIndexApplication $locationIndexApplication,
        private readonly LocationCrudApplication $locationCrudApplication,
        private readonly LocationService $locationService,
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
        return Inertia::render('MasterData/Locations/Index', [
            'data' => $this->locationIndexApplication->fetch($request),
            'province_options' => $this->locationIndexApplication->provinceOptions(),
            'region_options' => LocationRegionEnum::getValues(),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('MasterData/Locations/Create', [
            'region_options' => convertToSelectOptions(LocationRegionEnum::getValues()),
        ]);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit($id): Response
    {
        return Inertia::render('MasterData/Locations/Edit', [
            'data' => $this->locationCrudApplication->find((int) $id),
            'region_options' => convertToSelectOptions(LocationRegionEnum::getValues()),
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
        $data = $this->locationCrudApplication->find((int) $id);

        return Inertia::render('MasterData/Locations/Show', [
            'data' => [
                ...$data->toArray(),
                ...$this->locationService->formatUsers($data),
                ...['inUsed' => $data->proposals()->exists()]
            ],
        ]);
    }

    /**
     * Action create new data
     *
     * @param LocationCreateRequest $request
     * @return Redirector|RedirectResponse
     */
    public function store(LocationCreateRequest $request): Redirector|RedirectResponse
    {
        $this->locationCrudApplication->create($request);

        if ($request->createmore !== 'false') {
            return ApplicationLayer::responseSuccess('/locations/create', 'Data lokasi berhasil di tambahkan');
        }

        return ApplicationLayer::responseSuccess('/locations', 'Data lokasi berhasil di tambahkan');
    }

    /**
     * Action update with existing data
     *
     * @param LocationUpdateRequest $request
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function update(LocationUpdateRequest $request, $id): Redirector|RedirectResponse
    {
        $this->locationCrudApplication->update((int) $id, $request);

        return ApplicationLayer::responseSuccess('/locations', 'Data lokasi berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function delete($id): Redirector|RedirectResponse
    {
        $this->locationCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess('/locations', 'Data lokasi berhasil di hapus');
    }
}
