<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\ActivityLog\Services\DistributionMemoLogService;
use App\Domain\MasterData\Applications\TemplateFormCrudApplication;
use App\Domain\Proposal\Applications\DistributionMemoCrudApplication;
use App\Domain\Proposal\Applications\DistributionMemoIndexApplication;
use App\Domain\Proposal\Applications\ProposalDistributionMemoCrudApplication;
use App\Domain\Proposal\Applications\ProposalDistributionMemoDetailApplication;
use App\Domain\Proposal\Applications\ProposalDistributionMemoEditApplication;
use App\Domain\Proposal\Applications\ProposalDistributionMemoIndexApplication;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Proposal\DistributionMemoCreateAutosaveRequest;
use App\Http\Requests\Proposal\DistributionMemoCreateRequest;
use App\Http\Requests\Proposal\DistributionMemoUpdateRequest;
use App\Http\Resources\Notification\ReminderLog\ReminderLogResource;
use App\Http\Resources\Proposal\DistributionMemo\MemoDetailResource;
use App\Http\Resources\Proposal\DistributionMemo\MemoEditResource;
use App\Http\Resources\Proposal\DistributionMemo\MemoIndexCollection;
use App\Http\Resources\Proposal\ProposalDistributionMemo\ProposalMemoDetailCollection;
use App\Http\Resources\Proposal\ProposalDistributionMemo\ProposalMemoIndexCollection;
use App\Http\Resources\Proposal\ProposalDistributionMemo\ProposalMemoIndexResource;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DistributionMemoController extends Controller
{
    public function __construct(
        private readonly DistributionMemoIndexApplication $distributionMemoIndexApplication,
        private readonly DistributionMemoCrudApplication  $distributionMemoCrudApplication,
        private readonly ProposalDistributionMemoIndexApplication $proposalMemoIndexApplication,
        private readonly ProposalDistributionMemoDetailApplication $proposalMemoDetailApplication,
        private readonly ProposalDistributionMemoCrudApplication $proposalMemoCrudApplication,
        private readonly TemplateFormCrudApplication $templateFormCrudApplication,
        private readonly ProposalDistributionMemoDetailApplication $proposalDistributionMemo,
        private readonly ProposalDistributionMemoEditApplication $proposalMemoEditApplication,
        private readonly DistributionMemoLogService $distributionMemoLogService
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
        $data = $this->distributionMemoIndexApplication->fetch($request);

        return Inertia::render('Proposals/DistributionMemo/Index', [
            'data' => ((new MemoIndexCollection($data->items))->additional(['meta' => $data->meta])),
            'memoStatus' => ProposalStatus::getValues(),
            'yearList' => $this->distributionMemoIndexApplication->yearList(),
        ]);
    }

    /**
     * Show create page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function create(DataTableRequest $request): Response
    {
        $data = $this->proposalMemoIndexApplication->fetch($request);
        $template = $this->distributionMemoCrudApplication->getFileLinkTemplateForm();

        return Inertia::render('Proposals/DistributionMemo/Create', [
            'proposalMemo' => (new ProposalMemoIndexCollection($data->items))->additional(['meta' => $data->meta]),
            'templateForm' => $template,
        ]);
    }

    /**
     * Show detail page
     *
     * @param DataTableRequest $request
     * @param int $id
     * @return Response
     */
    public function show(DataTableRequest $request, $id): Response
    {
        $id = (int) $id;
        $distributionMemo = $this->distributionMemoCrudApplication->find($id);
        $stateMemo = $this->distributionMemoCrudApplication->findApproval($id);
        $proposalDistributionMemo = $this->proposalMemoDetailApplication->fetch($request, $id);

        $props = [
            'memo' => new MemoDetailResource($distributionMemo),
            'proposalMemo' => (new ProposalMemoDetailCollection($proposalDistributionMemo->items))->additional(['meta' => $proposalDistributionMemo->meta]),
            'logs' => $this->distributionMemoLogService->getDistributionMemoLogs($id),
            'attachmentLogs' => $this->distributionMemoLogService->getDistributionMemoAttachmentsHistory($id),
            'stateMemo' => $stateMemo,
            'reminder_logs' => ReminderLogResource::collection($distributionMemo->reminderLogs()->get())->withoutWrapping(),
        ];

        return Inertia::render('Proposals/DistributionMemo/Detail', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(DataTableRequest $request, $id): Response
    {
        $id = (int) $id;
        $distributionMemo = $this->distributionMemoCrudApplication->find($id);
        $distributionMemoProposalIds = $distributionMemo->proposalMemo()->pluck('proposal_id')->toArray();
        $proposalDistributionMemo = $this->proposalMemoEditApplication->fetch($request, $distributionMemoProposalIds);
        $proposalMemoExists = $this->proposalMemoDetailApplication->fetchProposalExists($id);
        $choosenProposal = $this->proposalMemoDetailApplication->fetch($request, $id);

        $allowedStatuses = [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK, ProposalStatus::DONE];

        abort_if(!in_array($distributionMemo->status, $allowedStatuses), 404);

        return Inertia::render('Proposals/DistributionMemo/Edit', [
            'memo' => new MemoEditResource($distributionMemo),
            'proposalMemo' => (new ProposalMemoIndexCollection($proposalDistributionMemo->items))->additional(['meta' => $proposalDistributionMemo->meta]),
            'proposalMemoExists' => ProposalMemoIndexResource::collection($proposalMemoExists)->toArray(request()),
            'choosenProposal' => (array_column($choosenProposal->items, 'proposal_id')),
            'templateForm' => $this->distributionMemoCrudApplication->getFileLinkTemplateForm(),
        ]);
    }

    /**
     * Action create new data
     *
     * @param DistributionMemoCreateRequest $requestDistributionMemo
     * @return Redirector|RedirectResponse
     */
    public function store(DistributionMemoCreateRequest $requestDistributionMemo): Redirector|RedirectResponse
    {
        $latestMemo = DB::transaction(function () use ($requestDistributionMemo) {
            $latestMemo = $this->distributionMemoCrudApplication->create($requestDistributionMemo);
            $this->proposalMemoCrudApplication->create($requestDistributionMemo->proposalArray, $latestMemo->id);
            $this->distributionMemoCrudApplication->updateTotalAndCommitment($latestMemo->id);

            return $latestMemo;
        });

        return ApplicationLayer::responseSuccess("/distribution-memos/{$latestMemo->id}", 'Data memo penyaluran berhasil di tambahkan');
    }

    public function autosave(DistributionMemoAutosaveRequest $requestDistributionMemo): JsonResponse 
    {
        $data = $this->distributionMemoCrudApplication->createOrUpdate($requestDistributionMemo);

        return ApplicationLayer::responseJsonSuccess((new MemoDetailResource($data))->toArray($requestDistributionMemo));
    }

    /**
     * Action update exists data
     *
     * @param DistributionMemoUpdateRequest $request
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function update(DistributionMemoUpdateRequest $requestDistributionMemo, $id): Redirector|RedirectResponse
    {
        $id = (int) $id;

        DB::transaction(function () use ($requestDistributionMemo, $id) {
            $this->distributionMemoCrudApplication->update($id, $requestDistributionMemo);
            if ($requestDistributionMemo->has('proposalArray')) {
                $this->proposalMemoCrudApplication->update($requestDistributionMemo->proposalArray, $id);
                $this->distributionMemoCrudApplication->updateTotalAndCommitment($id);
            }
        });

        return ApplicationLayer::responseSuccess("/distribution-memos/{$id}", 'Data memo penyaluran berhasil di perbaharui');
    }

    /**
     * Action delete exists data
     *
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function delete($id): Redirector|RedirectResponse
    {
        $id = (int) $id;

        $this->distributionMemoCrudApplication->delete($id);
        $this->proposalMemoCrudApplication->deleteSelectedProposals($id);

        return ApplicationLayer::responseSuccess("/distribution-memos/", 'Data memo penyaluran berhasil di hapus');
    }

    public function createAutosavePage(DataTableRequest $request, $id): Response 
    {
        $id = (int) $id;
        $distributionMemo = $this->distributionMemoCrudApplication->find($id);
        $distributionMemoProposalIds = $distributionMemo->proposalMemo()->pluck('proposal_id')->toArray();
        $proposalDistributionMemo = $this->proposalMemoEditApplication->fetch($request, $distributionMemoProposalIds);
        $proposalMemoExists = $this->proposalMemoDetailApplication->fetchProposalExists($id);
        $choosenProposal = $this->proposalMemoDetailApplication->fetch($request, $id);

        $allowedStatuses = [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK, ProposalStatus::DONE];

        abort_if(!in_array($distributionMemo->status, $allowedStatuses), 404);

        return Inertia::render('Proposals/DistributionMemo/CreateAutoSave', [
            'memo' => new MemoEditResource($distributionMemo),
            'proposalMemo' => (new ProposalMemoIndexCollection($proposalDistributionMemo->items))->additional(['meta' => $proposalDistributionMemo->meta]),
            'proposalMemoExists' => ProposalMemoIndexResource::collection($proposalMemoExists)->toArray(request()),
            'choosenProposal' => (array_column($choosenProposal->items, 'proposal_id')),
            'templateForm' => $this->distributionMemoCrudApplication->getFileLinkTemplateForm(),
        ]);
    }

    /**
     * Action create autosave
     *
     * @param DistributionMemoCreateAutosaveRequest $request
     * @return JsonResponse
     */
    public function autosave(DistributionMemoCreateAutosaveRequest $request): JsonResponse
    {
        $data = $this->distributionMemoCrudApplication->createOrUpdateAutosave($request);

        return ApplicationLayer::responseJsonSuccess((new MemoDetailResource($data))->toArray(request()));
    }
}
