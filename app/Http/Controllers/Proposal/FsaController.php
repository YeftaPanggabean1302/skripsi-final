<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Applications\FsaApplication;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Enums\ConditionType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Proposal\FSA\FsaProcessRequest;
use App\Http\Requests\Proposal\FSA\FsaUpdateRequest;
use App\Http\Resources\Proposal\DetailResource as ProposalDetailResource;
use App\Http\Resources\Proposal\FSA\DetailResource as FsaDetailResource;
use App\Http\Resources\Proposal\FSA\EditResource;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class FsaController extends Controller
{
    public function __construct(
        private readonly FsaApplication $fsaApplication,
        private readonly ProposalCrudApplication $proposalCrudApplication
    ) {
    }

    /**
     * Menampilkan halaman proses FSA
     *
     * @param int $proposal_id
     * @return Response
     */
    public function process($proposal_id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);

        return Inertia::render('Proposals/Fsas/Process', [
            'download_template_fsa' => $this->fsaApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
            'approval_state_options' => convertToSelectOptions([ApprovalState::APPROVED, ApprovalState::REJECTED]),
            'is_exists' => $proposal->fsa()->exists(),
        ]);
    }

    /**
     * Aksi submited saat proses FSA with condition skip approval
     *
     * @param FsaProcessRequest $request
     * @param int $proposal_id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function processSubmited(FsaProcessRequest $request, $proposal_id): RedirectResponse|Redirector
    {
        $proposal_id = (int) $proposal_id;
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        if ($proposal->fsa()->exists()) {
            return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Gagal menyimpan data FSA karena proses FSA pada proposal tersebut telah dilakukan');
        }

        $this->fsaApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Proses FSA berhasil dibuat');
    }

    /**
     * Menampilkan halaman edit FSA
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function edit($proposal_id, $id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);
        $fsa = $this->fsaApplication->find((int) $id);
        abort_if(!in_array($fsa->status, [ProposalStatus::DRAFT, ProposalStatus::DONE]), 403);

        return Inertia::render('Proposals/Fsas/Edit', [
            'download_template_fsa' => $this->fsaApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
            'fsa' => new EditResource($fsa),
        ]);
    }

    /**
     * Aksi submited saat proses FSA
     *
     * @param FsaUpdateRequest $request
     * @param int $proposal_id
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function update(FsaUpdateRequest $request, $proposal_id, $id): RedirectResponse|Redirector
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);
        if (!in_array($proposal->fsa->status, [ProposalStatus::DRAFT, ProposalStatus::DONE])) {
            return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Gagal memperbaharui data FSA karena data sedang dalam proses persetujuan');
        }
        $this->fsaApplication->update((int) $id, $request->validated());

        return ApplicationLayer::responseSuccess("/proposals/{$proposal->id}", 'Proses FSA berhasil diperbaharui');
    }

    /**
     * Menampilkan halaman detail
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function show($proposal_id, $id): Response
    {
        $proposal = $this->proposalCrudApplication->find((int) $proposal_id);
        $fsa = $this->fsaApplication->find((int) $id);

        return Inertia::render('Proposals/Fsas/Show', [
            'download_template_fsa' => $this->fsaApplication->getFileLinkTemplateForm(),
            'proposal' => new ProposalDetailResource($proposal),
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
            'fsa' => new FsaDetailResource($fsa),
        ]);
    }
}
