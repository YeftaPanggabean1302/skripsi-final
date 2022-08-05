<?php

namespace App\Http\Controllers\MasterData;

use App\Domain\MasterData\Applications\LocationCrudApplication;
use App\Domain\MasterData\Applications\LocationIndexApplication;
use App\Domain\MasterData\Services\LocationService;
use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\LocationCreateRequest;
use App\Http\Requests\MasterData\LocationUpdateRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LocationController extends Controller
{
    public function __construct(
        public LocationIndexApplication $locationIndexApplication,
        public LocationCrudApplication $locationCrudApplication,
        public LocationService $locationService,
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
        $data = $this->locationIndexApplication->fetch($request);
        $props = [
            'data' => $data,
        ];

        return Inertia::render('MasterData/Locations/Index', $props);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('MasterData/Locations/Create');
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $data = $this->locationCrudApplication->find($id);

        return Inertia::render('MasterData/Locations/Edit', [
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
        $data = $this->locationCrudApplication->find($id);

        return Inertia::render('MasterData/Locations/Show', [
            'data' => [
                ...$data->toArray(),
                ...$this->locationService->formatUsers($data)
            ],
        ]);
    }

    /**
     * Action create new data
     *
     * @param LocationCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(LocationCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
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
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(LocationUpdateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->locationCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess('/locations', 'Data lokasi berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->locationCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/locations', 'Data lokasi berhasil di hapus');
    }
}
