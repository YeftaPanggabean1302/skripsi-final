<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Applications\ProposalIndexApplication;
use App\Domain\Proposal\Enums\ProposalType;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Proposal\ProposalCreateRequest;
use App\Http\Requests\Proposal\ProposalUpdateRequest;
use App\Http\Resources\Proposal\DetailResource;
use App\Http\Resources\Proposal\EditResource;
use App\Http\Resources\Proposal\IndexCollection;
use App\Shareds\ApplicationLayer;
use Inertia\Inertia;
use Inertia\Response;

class ProposalController extends Controller
{
    public function __construct(
        private readonly ProposalIndexApplication $proposalIndexApplication,
        private readonly ProposalCrudApplication  $proposalCrudApplication,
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
        $data = $this->proposalIndexApplication->fetch($request);

        return Inertia::render('Proposals/Index', [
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
        return Inertia::render('Proposals/Create', [
            'proposal_types' => convertToSelectOptions(ProposalType::getValues()),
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
        $proposal = $this->proposalCrudApplication->find($id);

        return Inertia::render('Proposals/Detail', [
            'data' => new DetailResource($proposal),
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
        $proposal = $this->proposalCrudApplication->find($id);
        if (! $proposal->is_draft) {
            abort(404);
        }

        return Inertia::render('Proposals/Edit', [
            'proposal_types' => convertToSelectOptions(ProposalType::getValues()),
            'data' => new EditResource($proposal),
        ]);
    }

    /**
     * Action create new data
     *
     * @param ProposalCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(ProposalCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->proposalCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess('/proposals', 'Data proposal berhasil di tambahkan');
    }

    /**
     * Action update exists data
     *
     * @param ProposalUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(ProposalUpdateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->proposalCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$id}", 'Data proposal berhasil di perbaharui');
    }

    /**
     * Action delete exists data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->proposalCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/proposals', 'Data proposal berhasil di hapus');
    }
}
