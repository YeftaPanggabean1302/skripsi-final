<?php

namespace App\Http\Controllers\MasterData;

use App\Domain\ActivityLog\Services\HeadcountLogService;
use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountCreateRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountUpdateRequest;
use App\Http\Resources\MasterData\Headcount\HeadcountEditResource;
use App\Http\Resources\MasterData\Headcount\HeadcountDetailResource;
use App\Http\Resources\MasterData\Headcount\HeadcountIndexCollection;
use App\Domain\MasterData\Applications\Headcount\HeadcountCrudApplication;
use App\Domain\MasterData\Applications\Headcount\HeadcountIndexApplication;


class HeadcountController extends Controller
{
    public function __construct(
        public HeadcountIndexApplication $headcountIndexApplication,
        public HeadcountCrudApplication $headcountCrudApplication,
        public HeadcountLogService $headcountLogService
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
        $data = $this->headcountIndexApplication->fetch($request);
        $props = [
            'data' => (new HeadcountIndexCollection($data->items))->additional(['meta' => $data->meta]),
        ];

        return Inertia::render('MasterData/Headcount/Index', $props);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('MasterData/Headcount/Create');
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit($id): Response
    {
        $data = $this->headcountCrudApplication->find((int) $id);
        $props = [
            'data' => new HeadcountEditResource($data),
        ];

        return Inertia::render('MasterData/Headcount/Edit', $props);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show($id): Response
    {
        $headcount = $this->headcountCrudApplication->find((int) $id);
        $props = [
            'data' => new HeadcountDetailResource($headcount),
            'logs' => $this->headcountLogService->getHeadcountLogs($headcount->id)
        ];

        return Inertia::render('MasterData/Headcount/Show', $props);
    }

    /**
     * Action create new data
     *
     * @param HeadcountCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(HeadcountCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->headcountCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/headcounts', 'Data Headcount berhasil di tambahkan');
    }

    /**
     * Action update with existing data
     *
     * @param HeadcountUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(HeadcountUpdateRequest $request, $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $id = (int) $id;

        $this->headcountCrudApplication->update($id, $request);
        return ApplicationLayer::responseSuccess("/headcounts/{$id}", 'Data Headcount berhasil di perbaharui');
    }

    /**
     * Action delete with existing data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete($id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->headcountCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess('/headcounts', 'Data Headcount berhasil di hapus');
    }
}
