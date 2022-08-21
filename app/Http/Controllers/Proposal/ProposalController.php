<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Applications\ProposalIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Proposal\ProposalCreateRequest;
use App\Http\Resources\Proposal\DetailResource;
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
            'sectors' => [],
            'stakeholder_departements' => [],
            'stakeholder_proposers' => [],
            'beneficiary_company_name' => [],
            'location_provinces' => [],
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
        $proposal = new DetailResource($this->proposalCrudApplication->find($id));

        return Inertia::render('Proposals/Detail', [
            'id' => $id,
            'data' => $proposal,
        ]);
    }

    /**
     * Action create new data
     *
     * @param ProposalCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(ProposalCreateRequest $request)
    {
        $this->proposalCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess('/proposals', 'Data proposal berhasil di tambahkan');
    }
}
