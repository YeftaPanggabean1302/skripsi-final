<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\ActivityLog\Services\DistributionMemoLogService;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\MasterData\Applications\TemplateFormCrudApplication;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Events\ApprovalEvent;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use Illuminate\Routing\Redirector;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use App\Http\Requests\DataTableRequest;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Http\Requests\Proposal\DistributionMemoCreateRequest;
use App\Http\Requests\Proposal\DistributionMemoUpdateRequest;
use App\Http\Requests\Proposal\DistributionMemoApprovalRequest;
use App\Http\Requests\Proposal\DistributionMemoFinalUploadRequest;
use App\Http\Resources\Proposal\DistributionMemo\MemoEditResource;
use App\Http\Resources\Proposal\DistributionMemo\MemoDetailResource;
use App\Domain\Proposal\Applications\DistributionMemoCrudApplication;
use App\Http\Requests\Proposal\ProposalDistributionMemoCreateRequest;
use App\Http\Requests\Proposal\ProposalDistributionMemoUpdateRequest;
use App\Http\Resources\Proposal\DistributionMemo\MemoIndexCollection;
use App\Domain\Proposal\Applications\DistributionMemoIndexApplication;
use App\Domain\Proposal\Applications\ProposalDistributionMemoCrudApplication;
use App\Domain\Proposal\Applications\ProposalDistributionMemoIndexApplication;
use App\Domain\Proposal\Applications\ProposalDistributionMemoDetailApplication;
use App\Domain\Proposal\Applications\ProposalDistributionMemoEditApplication;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Resources\Proposal\ProposalDistributionMemo\ProposalMemoIndexCollection;
use App\Http\Resources\Proposal\ProposalDistributionMemo\ProposalMemoDetailCollection;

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
    public function show(DataTableRequest $request, int $id): Response
    {
        $distributionMemo = $this->distributionMemoCrudApplication->find($id);
        $stateMemo = $this->distributionMemoCrudApplication->findApproval($id);
        $proposalDistributionMemo = $this->proposalMemoDetailApplication->fetch($request, $id);

        $props = [
            'memo' => new MemoDetailResource($distributionMemo),
            'proposalMemo' => (new ProposalMemoDetailCollection($proposalDistributionMemo->items))->additional(['meta' => $proposalDistributionMemo->meta]),
            'logs' => $this->distributionMemoLogService->getDistributionMemoLogs($id),
            'attachmentLogs' => $this->distributionMemoLogService-> getDistributionMemoAttachmentsHistory($id),
            'stateMemo' => $stateMemo,
        ];

        return Inertia::render('Proposals/DistributionMemo/Detail', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(DataTableRequest $request, int $id): Response
    {
        $distributionMemo = $this->distributionMemoCrudApplication->find($id);
        $distributionMemoProposalIds = $distributionMemo->proposalMemo()->pluck('proposal_id')->toArray();
        $proposalDistributionMemo = $this->proposalMemoEditApplication->fetch($request, $distributionMemoProposalIds);
        $choosenProposal = $this->proposalMemoDetailApplication->fetch($request, $id);

        $allowedStatuses = [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK];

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
    public function decision(int $id): Response
    {
        $props = [
            'options' => ['Approve', 'Feedback'],
            'id' => $id
        ];

        return Inertia::render('Proposals/DistributionMemo/Approval', $props);
    }

    /**
     * Show upload final page
     *
     * @param int $id
     * @return Response
     */
    public function final(int $id): Response
    {
        return Inertia::render('Proposals/DistributionMemo/Final', [
            'id' => $id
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

            event(
                new ApprovalEvent(
                    $this->distributionMemoCrudApplication->find($latestMemoId),
                    RoleList::TJSL_COORDINATOR,
                    TriggerModuleName::APPROVAL
                )
            );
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
    public function update(DistributionMemoUpdateRequest $requestDistributionMemo, ProposalDistributionMemoUpdateRequest $proposalMemoRequest, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->distributionMemoCrudApplication->update($id, $requestDistributionMemo);

        $this->proposalMemoCrudApplication->update($proposalMemoRequest->proposalArray, $id);

        $this->distributionMemoCrudApplication->updateTotalAndCommitment($id);

        return ApplicationLayer::responseSuccess("/distribution-memos/{$id}", 'Data memo penyaluran berhasil di perbaharui');
    }

    /**
     * Action delete exists data
     *
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function delete(int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->distributionMemoCrudApplication->delete($id);
        $this->proposalMemoCrudApplication->deleteSelectedProposals($id);

        return ApplicationLayer::responseSuccess("/distribution-memos/", 'Data memo penyaluran berhasil di hapus');
    }

    /**
     * Aksi approval penyaluran memo
     *
     * @param DistributionMemoApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(int $id, DistributionMemoApprovalRequest $request): RedirectResponse|Redirector
    {
        $data = $this->distributionMemoCrudApplication->find($id);

        if ($request->input('is_approve')) {
            $this->distributionMemoCrudApplication->approved($id);
            event(new ApprovalEvent($data, RoleList::TJSL_COORDINATOR, TriggerModuleName::APPROVED_REJECTED));
        } else {
            $this->distributionMemoCrudApplication->feedback($id, $request);
            event(new ApprovalEvent($data, RoleList::TJSL_COORDINATOR, TriggerModuleName::FEEDBACK_REVISION));
        }

        $label = $request->input('is_approve') ? 'disetujui' : 'dikembalikan';

        return ApplicationLayer::responseSuccess("/distribution-memos/{$id}", "Penyaluran memo berhasil {$label}");
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param DistributionMemoFinalUploadRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(DistributionMemoFinalUploadRequest $request, int $id): RedirectResponse|Redirector
    {
        $this->distributionMemoCrudApplication->finalUpload($request, $id);

        return ApplicationLayer::responseSuccess("/distribution-memos/{$id}", "Final upload penyaluran memo berhasil");
    }
}
