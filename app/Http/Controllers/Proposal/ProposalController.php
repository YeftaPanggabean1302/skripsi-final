<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\ActivityLog\Services\ProposalLogService;
use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use Illuminate\Routing\Redirector;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use App\Http\Requests\DataTableRequest;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Resources\Proposal\EditResource;
use App\Http\Resources\Proposal\DetailResource;
use App\Http\Resources\Proposal\IndexCollection;
use App\Http\Requests\Proposal\ProposalCreateRequest;
use App\Http\Requests\Proposal\ProposalUpdateRequest;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Applications\ProposalIndexApplication;

class ProposalController extends Controller
{
    public function __construct(
        private readonly ProposalIndexApplication $proposalIndexApplication,
        private readonly ProposalCrudApplication  $proposalCrudApplication,
        private readonly ProposalLogService       $proposalLogService,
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
            'proposal_status_options' => convertToSelectOptions(
                array_merge(
                    ProposalStatus::getValues(),
                    ['Ditolak']
                )
            ),
            'proposal_phase_options' => convertToSelectOptions([ProposalPhaseType::FSA, ProposalPhaseType::SURVEY, ProposalPhaseType::ASSESSMENT, ProposalPhaseType::DONE]),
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
        return Inertia::render('Proposals/Detail', [
            'data' => new DetailResource(
                $this->proposalCrudApplication->find($id)
            ),
            'logs' => $this->proposalLogService->getProposalLogs($id),
            'attachmentLogs' => $this->proposalLogService->getProposalAttachmentsHistory($id),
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
            'proposal_status_options' => convertToSelectOptions(
                array_merge(
                    ProposalStatus::getValues(),
                    ['Ditolak']
                )
            ),
            'proposal_phase_options' => convertToSelectOptions(ProposalPhaseType::getValues()),
        ]);
    }

    /**
     * Action create new data
     *
     * @param ProposalCreateRequest $request
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function store(ProposalCreateRequest $request): Redirector|RedirectResponse
    {
        $this->proposalCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess('/proposals', 'Data proposal berhasil di tambahkan');
    }

    /**
     * Action update exists data
     *
     * @param ProposalUpdateRequest $request
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function update(ProposalUpdateRequest $request, int $id): Redirector|RedirectResponse
    {
        $this->proposalCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$id}", 'Data proposal berhasil di perbaharui');
    }

    /**
     * Action delete exists data
     *
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function delete(int $id): Redirector|RedirectResponse
    {
        $this->proposalCrudApplication->delete($id);

        return ApplicationLayer::responseSuccess('/proposals', 'Data proposal berhasil di hapus');
    }
}
