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
use App\Domain\Proposal\Models\DistributionMemo;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Proposal\DistributionMemoApprovalRequest;
use App\Http\Requests\Proposal\DistributionMemoCreateRequest;
use App\Http\Requests\Proposal\DistributionMemoFinalUploadRequest;
use App\Http\Requests\Proposal\DistributionMemoUpdateRequest;
use App\Http\Requests\Proposal\ProposalDistributionMemoCreateRequest;
use App\Http\Requests\Proposal\ProposalDistributionMemoUpdateRequest;
use App\Http\Resources\Notification\ReminderLog\ReminderLogResource;
use App\Http\Resources\Proposal\DistributionMemo\MemoDetailResource;
use App\Http\Resources\Proposal\DistributionMemo\MemoEditResource;
use App\Http\Resources\Proposal\DistributionMemo\MemoIndexCollection;
use App\Http\Resources\Proposal\ProposalDistributionMemo\ProposalMemoDetailCollection;
use App\Http\Resources\Proposal\ProposalDistributionMemo\ProposalMemoIndexCollection;
use App\Shareds\ApplicationLayer;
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
        $choosenProposal = $this->proposalMemoDetailApplication->fetch($request, $id);

        $allowedStatuses = [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK, ProposalStatus::DONE];

        abort_if(!in_array($distributionMemo->status, $allowedStatuses), 404);

        $props = [
            'memo' => new MemoEditResource($distributionMemo),
            'proposalMemo' => (new ProposalMemoIndexCollection($proposalDistributionMemo->items))->additional(['meta' => $proposalDistributionMemo->meta]),
            'choosenProposal' => (array_column($choosenProposal->items, 'proposal_id')),
        ];

        return Inertia::render('Proposals/DistributionMemo/Edit', $props);
    }

    /**
     * Show approval page
     *
     * @return Response
     */
    public function decision($id): Response
    {
        $props = [
            'options' => ['Approve', 'Feedback'],
            'id' => (int) $id
        ];

        return Inertia::render('Proposals/DistributionMemo/Approval', $props);
    }

    /**
     * Show upload final page
     *
     * @param int $id
     * @return Response
     */
    public function final($id): Response
    {
        return Inertia::render('Proposals/DistributionMemo/Final', [
            'id' => (int) $id
        ]);
    }

    /**
     * Action create new data
     *
     * @param DistributionMemoCreateRequest $requestDistributionMemo
     * @param ProposalDistributionMemoCreateRequest $requestProposalDistributionMemo
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(DistributionMemoCreateRequest $requestDistributionMemo, ProposalDistributionMemoCreateRequest $requestProposalDistributionMemo): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        DB::transaction(function () use ($requestDistributionMemo, $requestProposalDistributionMemo) {
            $this->distributionMemoCrudApplication->create($requestDistributionMemo);
            $latestMemoId = DistributionMemo::latest()->value('id');
            $this->proposalMemoCrudApplication->create($requestProposalDistributionMemo->proposalArray, $latestMemoId);
            $this->distributionMemoCrudApplication->updateTotalAndCommitment($latestMemoId);
            $this->distributionMemoCrudApplication->createNewApproval($latestMemoId);
        });

        return ApplicationLayer::responseSuccess('/distribution-memos', 'Data memo penyaluran berhasil di tambahkan');
    }

    /**
     * Action update exists data
     *
     * @param DistributionMemoUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(DistributionMemoUpdateRequest $requestDistributionMemo, ProposalDistributionMemoUpdateRequest $proposalMemoRequest, $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $id = (int) $id;

        DB::transaction(function () use ($requestDistributionMemo, $proposalMemoRequest, $id) {
            $this->distributionMemoCrudApplication->update($id, $requestDistributionMemo);
            $this->proposalMemoCrudApplication->update($proposalMemoRequest->proposalArray, $id);
            $this->distributionMemoCrudApplication->updateTotalAndCommitment($id);
        });

        return ApplicationLayer::responseSuccess("/distribution-memos/{$id}", 'Data memo penyaluran berhasil di perbaharui');
    }

    /**
     * Action delete exists data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete($id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $id = (int) $id;

        $this->distributionMemoCrudApplication->delete($id);
        $this->proposalMemoCrudApplication->deleteSelectedProposals($id);

        return ApplicationLayer::responseSuccess("/distribution-memos/", 'Data memo penyaluran berhasil di hapus');
    }

    /**
     * Aksi approval memo penyaluran
     *
     * @param DistributionMemoApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval($id, DistributionMemoApprovalRequest $request): RedirectResponse|Redirector
    {
        $id = (int) $id;

        if ($request->input('is_approve')) {
            $this->distributionMemoCrudApplication->approved($id);
        } else {
            $this->distributionMemoCrudApplication->feedback($id, $request);
        }

        $label = $request->input('is_approve') ? 'disetujui' : 'dikembalikan';

        return ApplicationLayer::responseSuccess("/distribution-memos/{$id}", "Memo penyaluran berhasil {$label}");
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param DistributionMemoFinalUploadRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(DistributionMemoFinalUploadRequest $request, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;

        $this->distributionMemoCrudApplication->finalUpload($request, $id);

        return ApplicationLayer::responseSuccess("/distribution-memos/{$id}", "Final upload memo penyaluran berhasil");
    }
}
