<?php

namespace App\Http\Controllers\MasterData;

use App\Domain\MasterData\Applications\StakeholderCrudApplication;
use App\Domain\MasterData\Applications\StakeholderIndexApplication;
use App\Domain\MasterData\Enums\StakeholderTitleEnum;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\MasterData\StakeholderCreateRequest;
use App\Http\Requests\MasterData\StakeholderUpdateRequest;
use App\Http\Resources\MasterData\Stakeholder\DetailResource;
use App\Http\Resources\MasterData\Stakeholder\EditResource;
use App\Http\Resources\MasterData\Stakeholder\IndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class StakeholderController extends Controller
{
    public function __construct(
        private readonly StakeholderIndexApplication $stakeholderIndexApplication,
        private readonly StakeholderCrudApplication $stakeholderCrudApplication,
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
        $data = $this->stakeholderIndexApplication->fetch($request);

        return Inertia::render('MasterData/Stakeholders/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
            'departmentList' => $this->stakeholderIndexApplication->departmentList(),
            'directorateList' => $this->stakeholderIndexApplication->directorateList(),
            'scrDivisionList' => $this->stakeholderIndexApplication->scrDivisionList(),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('MasterData/Stakeholders/Create', [
            'titles' => convertToSelectOptions(StakeholderTitleEnum::getValues()),
        ]);
    }

    /**
     * Fungsi ini untuk menjalankan aksi simpan data baru
     *
     * @param StakeholderCreateRequest $request
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function store(StakeholderCreateRequest $request): RedirectResponse|Redirector
    {
        $stakeholder = $this->stakeholderCrudApplication->create($request->validated());
        $path = $request->get('createmore') == 'true' ? '/stakeholders/create' : "/stakeholders/{$stakeholder->id}";

        return ApplicationLayer::responseSuccess($path, 'Data stakeholder berhasil disimpan.');
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show($id): Response
    {
        return Inertia::render('MasterData/Stakeholders/Show', [
            'data' => new DetailResource(
                $this->stakeholderCrudApplication->find((int) $id)
            ),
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
        return Inertia::render('MasterData/Stakeholders/Edit', [
            'data' => new EditResource(
                $this->stakeholderCrudApplication->find((int) $id)
            ),
            'titles' => convertToSelectOptions(StakeholderTitleEnum::getValues()),
        ]);
    }

    /**
     * Fungsi ini untuk menjalankan aksi update data berdasarkan ID
     *
     * @param StakeholderUpdateRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function update(StakeholderUpdateRequest $request, $id)
    {
        $this->stakeholderCrudApplication->update((int) $id, $request->validated());

        return ApplicationLayer::responseSuccess("/stakeholders/{$id}", 'Data stakeholder berhasil diperbaharui.');
    }

    /**
     * Fungsi ini untuk menjalankan aksi hapus data berdasarkan ID
     *
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function delete($id)
    {
        $this->stakeholderCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess('/stakeholders', 'Data stakeholder berhasil dihapus.');
    }

    /**
     * Fungsi ini untuk menjalankan aksi sync ke db sherma
     *
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function syncToSherma(): RedirectResponse|Redirector
    {
        if (!config('smi.sherma_sync_on')) {
            return ApplicationLayer::responseSuccess('/stakeholders', 'Maaf, sync ke db sherma masih belum di aktifkan.');
        }

        $this->stakeholderCrudApplication->syncAll();
        return ApplicationLayer::responseSuccess('/stakeholders', 'Data stakeholder berhasil sync ke sherma.');
    }
}
