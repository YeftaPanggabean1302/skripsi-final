<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Applications\ProposalCrudApplication;
use App\Domain\Transaction\Applications\PksCrudApplication;
use App\Domain\Transaction\Applications\PksIndexApplication;
use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Enums\PksStatusEnum;
use App\Domain\Transaction\Services\PksService;
use App\Http\Controllers\Controller;
use App\Http\Requests\Approval\FormApprovalRequest;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Transaction\Pks\FormUpdateRequest;
use App\Http\Resources\Transaction\DraftPks\Beneficiary\SupportDocumentCollection;
use App\Http\Resources\Transaction\DraftPks\IndexCollection;
use App\Http\Resources\Transaction\Pks\DetailResource;
use App\Http\Resources\Transaction\Pks\EditResource;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class PksController extends Controller
{
    public function __construct(
        private readonly PksIndexApplication     $pksIndexApplication,
        private readonly PksCrudApplication      $pksCrudApplication,
        private readonly ProposalCrudApplication $proposalCrudApplication,
        private readonly PksService              $pksService,
    )
    {
    }

    /**
     * Menampilkan halaman index
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request): Response
    {
        $data = $this->pksIndexApplication->fetch($request);

        return Inertia::render('PKS/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
        ]);
    }

    /**
     * Menampilkan halaman detail
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $pks = $this->pksCrudApplication->find($id);
        abort_if(in_array($pks->status, DraftPksStatusEnum::getValues()), 404);

        return Inertia::render('PKS/Detail', [
            'data' => new DetailResource($pks),
        ]);
    }

    /**
     * Menampilkan halaman form edit
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $pks = $this->pksCrudApplication->find($id);
        abort_if(!in_array($pks->status, [
            LegalReviewStatus::LEGAL_REVIEW_APPROVED_FROM_RECEIVER,
            PksStatusEnum::PKS_FEEDBACK,
        ]), 404);

        return Inertia::render('PKS/Edit', [
            'data' => new EditResource($pks),
        ]);
    }

    /**
     * API POST proposal detail
     *
     * @param int $id
     * @return JsonResponse
     */
    public function proposalDetail(int $id): JsonResponse
    {
        $proposal = $this->proposalCrudApplication->find($id);

        return ApplicationLayer::responseJsonSuccess([
            'beneficiary_company_name' => $proposal->beneficiary->company_name,
            'support_documents' => new SupportDocumentCollection($proposal->beneficiary->beneficiaryDocument())
        ]);
    }

    /**
     * Aksi update data
     *
     * @param FormUpdateRequest $request
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function update(FormUpdateRequest $request, int $id): Redirector|RedirectResponse
    {
        $this->pksCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/pks/{$id}", 'PKS berhasil diperbaharui');
    }

    /**
     * Aksi ini untuk melakukan persetujuan data
     *
     * @param FormApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(FormApprovalRequest $request, int $id): RedirectResponse|Redirector
    {
        $pks = $this->pksCrudApplication->find($id);

        if ($request->input('approve') === ApprovalState::APPROVED) {
            $this->pksService->approved($pks);
        } elseif ($request->input('approve') === ApprovalState::FEEDBACK) {
            $this->pksService->feedback($pks, $request->input('notes'));
        }

        return ApplicationLayer::responseSuccess("/pks/{$id}", 'PKS berhasil diubah dengan status ' . $request->input('approve'));
    }

    /**
     * Menampilkan halaman upload final
     *
     * @param int $id
     * @return Response
     */
    public function uploadFinal(int $id): Response
    {
        $pks = $this->pksCrudApplication->find($id);
        abort_if($pks->status !== PksStatusEnum::PKS_UPLOAD_FINAL, 404);

        return Inertia::render('PKS/FinalUpload', [
            'data' => new EditResource($pks),
        ]);
    }

    /**
     * Aksi ini untuk melakukan upload final
     *
     * @param Request $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function uploadFinalSubmit(Request $request, int $id): RedirectResponse|Redirector
    {
        $request->validate(['upload_file' => ['required']]);

        $this->pksService->uploadFinal($id, $request->only('upload_file'));

        return ApplicationLayer::responseSuccess("/pks/{$id}", 'Upload Final PKS berhasil ditambahkan');
    }
}
