<?php

namespace App\Http\Controllers\Proposal;

use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Proposal\DistributionMemoCreateRequest;
use App\Http\Requests\Proposal\DistributionMemoUpdateRequest;
use App\Http\Resources\Proposal\DistributionMemo\MemoDetailResource;
use App\Domain\Proposal\Applications\DistributionMemoCrudApplication;
use App\Http\Resources\Proposal\DistributionMemo\MemoIndexCollection;
use App\Domain\Proposal\Applications\DistributionMemoIndexApplication;
use App\Domain\Proposal\Enums\DistributionMemoStatus;
use App\Http\Resources\Proposal\DistributionMemo\MemoEditResource;

class DistributionMemoController extends Controller
{
    public function __construct(
        private readonly DistributionMemoIndexApplication $distributionMemoIndexApplication,
        private readonly DistributionMemoCrudApplication  $distributionMemoCrudApplication,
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
        $data = $this->distributionMemoIndexApplication->fetch($request);

        return Inertia::render('Proposals/DistributionMemo/Index', [
            'data' => (new MemoIndexCollection($data->items))
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('Proposals/DistributionMemo/Create');
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $distributionMemo = $this->distributionMemoCrudApplication->find($id);

        return Inertia::render('Proposals/DistributionMemo/Detail', [
            'data' => new MemoDetailResource($distributionMemo),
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
        $distributionMemo = $this->distributionMemoCrudApplication->find($id);
        if (! $distributionMemo->status == DistributionMemoStatus::DRAFT) {
            abort(404);
        }

        return Inertia::render('Proposals/DistributionMemo/Edit', [
            'data' => new MemoEditResource($distributionMemo),
        ]);
    }

    /**
     * Action create new data
     *
     * @param DistributionMemoCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(DistributionMemoCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->distributionMemoCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/distribution-memos', 'Data memo penyaluran berhasil di tambahkan');
    }

    /**
     * Action update exists data
     *
     * @param DistributionMemoUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(DistributionMemoUpdateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->distributionMemoCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess('/distribution-memos', 'Data memo penyaluran berhasil di perbaharui');
    }

    /**
     * Action delete exists data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->distributionMemoApplication->delete($id);

        return ApplicationLayer::responseSuccess('/distribution-memos', 'Data memo penyaluran berhasil di hapus');
    }
}
