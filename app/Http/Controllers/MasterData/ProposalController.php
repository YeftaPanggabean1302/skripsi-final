<?php

namespace App\Http\Controllers\MasterData;

use App\Domain\MasterData\Applications\ProposalIndexApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Resources\MasterData\Proposal\IndexCollection;
use Inertia\Inertia;
use Inertia\Response;

class ProposalController extends Controller
{
    public function __construct(
        private ProposalIndexApplication $proposalIndexApplication,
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
}
