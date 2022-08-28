<?php

namespace App\Http\Controllers\Proposal;

use App\Domain\Proposal\Applications\FsaApplication;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Proposal\Enums\ConditionType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Proposal\FSA\FsaProcessRequest;
use App\Http\Requests\Proposal\FSA\FsaUpdateRequest;
use App\Http\Resources\Proposal\DetailResource;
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
        private readonly ProposalCrudApplication $proposalCrudApplication,
    )
    {
    }

    /**
     * Menampilkan halaman proses FSA
     *
     * @param int $proposal_id
     * @return Response
     */
    public function process(int $proposal_id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);

        return Inertia::render('Proposals/Fsas/Process', [
            'download_template_fsa' => $this->fsaApplication->getFileLinkTemplateForm(),
            'proposal' => new DetailResource($proposal),
            'status' => ProposalStatus::PROCESS,
            'conditions' => convertToSelectOptions(ConditionType::getValues()),
        ]);
    }

    /**
     * Aksi submited saat proses FSA
     *
     * @param FsaProcessRequest $request
     * @param int $proposal_id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     * @throws \Throwable
     */
    public function processSubmited(FsaProcessRequest $request, int $proposal_id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->proposalCrudApplication->find($proposal_id);
        $this->fsaApplication->create($request->validated());

        if ($request->status == ProposalStatus::PROCESS) {
            // event send email to approval user
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Proses FSA berhasil dibuat');
    }

    /**
     * Menampilkan halaman edit FSA
     *
     * @param int $proposal_id
     * @param int $id
     * @return Response
     */
    public function edit(int $proposal_id, int $id): Response
    {
        $proposal = $this->proposalCrudApplication->find($proposal_id);
        $fsa = $this->fsaApplication->find($id);

        return Inertia::render('Proposals/Fsas/Edit', [
            'download_template_fsa' => $this->fsaApplication->getPathTemplateForm(),
            'proposal' => new DetailResource($proposal),
            'conditions' => ConditionType::getValues(),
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
    public function update(FsaUpdateRequest $request, int $proposal_id, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->proposalCrudApplication->find($proposal_id);
        $this->fsaApplication->find($id);
        $this->fsaApplication->update($id, $request->validated());

        if ($request->status == ProposalStatus::PROCESS) {
            // event send email to approval user
        }

        return ApplicationLayer::responseSuccess("/proposals/{$proposal_id}", 'Proses FSA berhasil diperbaharui');
    }
}
