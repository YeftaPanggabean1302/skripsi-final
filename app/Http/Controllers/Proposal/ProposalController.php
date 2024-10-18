<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\IAM\Enums\RoleList;
use Illuminate\Http\JsonResponse;
use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use Illuminate\Routing\Redirector;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use App\Http\Requests\DataTableRequest;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Resources\Proposal\EditResource;
use App\Http\Resources\Proposal\DetailResource;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Http\Resources\Proposal\IndexCollection;
use App\Domain\Proposal\Services\ProposalService;
use App\Domain\MasterData\Enums\LocationRegionEnum;
use App\Http\Requests\Proposal\ProposalCreateRequest;
use App\Http\Requests\Proposal\ProposalUpdateRequest;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Http\Requests\Proposal\ProposalCreateAutosaveRequest;
use App\Domain\Proposal\Applications\ProposalIndexApplication;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;


class ProposalController extends Controller
{
    public function __construct(
        private readonly ProposalIndexApplication $proposalIndexApplication,
        private readonly ProposalCrudApplication  $proposalCrudApplication,
        private readonly ProposalService $proposalService,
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
        $user = Auth::user();
        $role = $user->role->name;
        $userId = $role !== RoleList::SUPER_ADMIN ? $user->id : null;

        $data = $this->proposalIndexApplication->fetch($request, $userId);
        $proposal_phases = ProposalPhaseType::getValues();

        return Inertia::render('Proposals/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
            'proposal_phase_options' => convertToSelectOptions($proposal_phases),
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
            'proposal_number' => $this->proposalService->generateNumber(),
            'proposal_types' => convertToSelectOptions(ProposalType::getValues()),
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
        $user = Auth::user();
        $role = $user->role->name;
        $userId = $role !== RoleList::SUPER_ADMIN ? $user->id : null;

        $proposal = $this->proposalCrudApplication->findByIdAndUserId((int) $id, $userId);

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
    public function edit($id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $id);
        abort_if(!$proposal->is_draft && !$proposal->phase === ProposalPhaseType::DONE, 404);
        $proposal_status = array_merge(ProposalStatus::getValues(), ['Ditolak']);

        return Inertia::render('Proposals/Edit', [
            'proposal_types' => convertToSelectOptions(ProposalType::getValues()),
            'data' => new EditResource($proposal),
            'proposal_status_options' => convertToSelectOptions($proposal_status),
            'proposal_phase_options' => convertToSelectOptions(ProposalPhaseType::getValues()),
            'region_options' => convertToSelectOptions(LocationRegionEnum::getValues()),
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
        $proposal = $this->proposalCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Data proposal berhasil di tambahkan');
    }

    /**
     * Action update exists data
     *
     * @param ProposalUpdateRequest $request
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function update(ProposalUpdateRequest $request, $id): Redirector|RedirectResponse
    {
        $id = (int) $id;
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
    public function delete($id): Redirector|RedirectResponse
    {
        $this->proposalCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess('/proposals', 'Data proposal berhasil di hapus');
    }

    /**
     * Update input checkbox survey
     *
     * @param $id
     * @return void
     */
    public function toggleSurvey($id): void
    {
        $this->proposalCrudApplication->toggleSurvey((int) $id);
    }

    /**
     * Controller untuk handle autosave ke status draft
     *
     * @param ProposalCreateAutosaveRequest $request
     * @param string|null $id
     * @return void | JsonResponse
     */
    public function autosaveDraft(ProposalCreateAutosaveRequest $request, string $id = null)
    {
        $proposal = $this->proposalCrudApplication->updateOrCreate($id, $request->validated());

        if ($request->is_redirect) {
            return ApplicationLayer::responseJsonSuccess([
                'id' => $proposal->id,
            ]);
        }
    }

    /**
     * Controller untuk menampilkan halaman form autosave
     *
     * @param string $id
     * @return Response
     */
    public function autosaveDraftPage(string $id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $id);
        abort_if(!$proposal->is_draft, 404);
        $proposal_status = array_merge(ProposalStatus::getValues(), ['Ditolak']);

        return Inertia::render('Proposals/CreateAutosave', [
            'proposal_types' => convertToSelectOptions(ProposalType::getValues()),
            'data' => new EditResource($proposal),
            'proposal_status_options' => convertToSelectOptions($proposal_status),
            'proposal_phase_options' => convertToSelectOptions(ProposalPhaseType::getValues()),
            'region_options' => convertToSelectOptions(LocationRegionEnum::getValues()),
        ]);
    }
}
