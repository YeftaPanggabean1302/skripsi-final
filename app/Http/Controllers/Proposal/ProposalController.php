<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Applications\ProposalIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Proposal\ProposalCreateRequest;
use App\Http\Resources\Proposal\IndexCollection;
use App\Shareds\ApplicationLayer;
use Inertia\Inertia;
use Inertia\Response;

class ProposalController extends Controller
{
    public function __construct(
        private ProposalIndexApplication $proposalIndexApplication,
        private ProposalCrudApplication $proposalCrudApplication,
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
        $data = $this->templateFormIndexApplication->fetch($request);

        return Inertia::render('MasterData/Proposals/Index', [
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
        return Inertia::render('MasterData/Proposals/FormProposal');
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
