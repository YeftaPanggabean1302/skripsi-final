<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\ActivityLog\Services\PksLogService;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\BeneficiaryService;
use App\Domain\MasterData\Services\SupportDocumentService;
use App\Domain\Transaction\Applications\DraftPksIndexApplication;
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
use App\Http\Resources\Common\Attachment\AttachmentCollection;
use App\Http\Resources\MasterData\SupportDocument\SupportDocumentResource;
use App\Http\Resources\Transaction\DraftPks\Beneficiary\BeneficiaryDocumentCollection;
use App\Http\Resources\Transaction\DraftPks\IndexCollection;
use App\Http\Resources\Transaction\Pks\DetailResource;
use App\Http\Resources\Transaction\Pks\EditResource;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class PksController extends Controller
{
    public function __construct(
        private readonly PksIndexApplication      $pksIndexApplication,
        private readonly PksCrudApplication       $pksCrudApplication,
        private readonly PksService               $pksService,
        private readonly DraftPksIndexApplication $draftPksIndexApplication,
        private readonly PksLogService            $pksLogService,
        private readonly BeneficiaryService       $beneficiaryService,
        private readonly SupportDocumentService   $supportDocumentService
    ) {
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
            'pks_status_options' => convertToSelectOptions(
                array_merge(PksStatusEnum::getValues(), [LegalReviewStatus::PROCESS_UPDATE_PKS])
            ),
        ]);
    }

    /**
     * Menampilkan halaman detail
     *
     * @param DataTableRequest $request
     * @param int $id
     * @return Response
     */
    public function show(DataTableRequest $request, $id): Response
    {
        $pks = $this->pksCrudApplication->find((int) $id);
        abort_if(in_array($pks->status, DraftPksStatusEnum::getValues()), 404);
        $list_beneficiary_documents = $this->draftPksIndexApplication->fetchBeneficiaryDocumentsByProposalId(
            $request,
            $pks->proposal_id,
            $pks->beneficiaryDocuments()->pluck('beneficiary_document_id')->toArray(),
            true
        );
        $listLegalReviewAdditionalFiles = $this->draftPksIndexApplication->fetchLegalReviewAdditionalFiles($request, $pks->id);

        return Inertia::render('PKS/Detail', [
            'data' => new DetailResource($pks),
            'list_beneficiary_documents' => (new BeneficiaryDocumentCollection($list_beneficiary_documents->items))
                ->additional(['meta' => $list_beneficiary_documents->meta]),
            'logs' => $this->pksLogService->getPksLogs($pks->id),
            'attachmentLogs' => $this->pksLogService->getPksAttachmentsHistory($pks->id),
            'download_template_verbal' => getFileLinkTemplateForm(TemplateFormNameType::VERBAL_SHEET),
            'list_legal_review_additional_files' => (new AttachmentCollection($listLegalReviewAdditionalFiles->items))
                ->additional(['meta' => $listLegalReviewAdditionalFiles->meta]),
        ]);
    }

    /**
     * Menampilkan halaman form edit
     *
     * @param DataTableRequest $request
     * @param int $id
     * @return Response
     */
    public function edit(DataTableRequest $request, $id): Response
    {
        $pks = $this->pksCrudApplication->find((int) $id);
        abort_if(!in_array($pks->status, [
            LegalReviewStatus::PROCESS_UPDATE_PKS,
            PksStatusEnum::DRAFT,
            PksStatusEnum::PKS_FEEDBACK,
            PksStatusEnum::PKS_APPROVED,
        ]), 404);
        $list_beneficiary_documents = $this->draftPksIndexApplication->fetchBeneficiaryDocumentsByProposalId(
            $request,
            $pks->proposal_id,
            $pks->beneficiaryDocuments()->pluck('beneficiary_document_id')->toArray(),
            true
        );

        return Inertia::render('PKS/Edit', [
            'data' => new EditResource($pks),
            'list_beneficiary_documents' => (new BeneficiaryDocumentCollection($list_beneficiary_documents->items))
                ->additional(['meta' => $list_beneficiary_documents->meta]),
        ]);
    }

    /**
     * Show approval page
     *
     * @param integer $id
     * @return Response
     */
    public function approvalPage($id): Response
    {
        $pks = $this->pksCrudApplication->find((int) $id);
        abort_if(!in_array($pks->status, [PksStatusEnum::PKS_APPROVAL]), 404);

        return Inertia::render('PKS/Approval', [
            'id' => $pks->id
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
    public function update(FormUpdateRequest $request, $id): Redirector|RedirectResponse
    {
        $id = (int) $id;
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
    public function approval(FormApprovalRequest $request, $id): RedirectResponse|Redirector
    {
        $pks = $this->pksCrudApplication->find((int) $id);

        if ($request->input('approve') === ApprovalState::APPROVED) {
            $this->pksService->approved($pks);
        } elseif ($request->input('approve') === ApprovalState::FEEDBACK) {
            $this->pksService->feedback($pks, $request->input('notes'));
        }

        return ApplicationLayer::responseSuccess("/pks/{$pks->id}", 'PKS berhasil diubah dengan status ' . $request->input('approve'));
    }

    /**
     * Menampilkan halaman upload final
     *
     * @param int $id
     * @return Response
     */
    public function uploadFinal($id): Response
    {
        $pks = $this->pksCrudApplication->find((int) $id);
        abort_if($pks->status !== PksStatusEnum::PKS_UPLOAD_FINAL, 404);

        return Inertia::render('PKS/FinalUpload', [
            'data' => new EditResource($pks),
            'id' => $pks->id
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
    public function uploadFinalSubmit(Request $request, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;

        $request->validate(['upload_file' => ['required']]);

        $this->pksService->uploadFinal($id, $request->only('upload_file'));

        return ApplicationLayer::responseSuccess("/pks/{$id}", 'Upload Final PKS berhasil ditambahkan');
    }

    /**
     * Menampilkan halaman upload verbal
     *
     * @param int $id
     * @return Response
     */
    public function uploadVerbal($id): Response
    {
        $pks = $this->pksCrudApplication->find((int) $id);
        abort_if($pks->status !== PksStatusEnum::PKS_UPLOAD_VERBAL, 404);

        return Inertia::render('PKS/UploadVerbalSheet', [
            'data' => new EditResource($pks),
            'download_template_verbal' => getFileLinkTemplateForm(TemplateFormNameType::VERBAL_SHEET),
            'id' => $pks->id
        ]);
    }

    /**
     * Aksi ini untuk melakukan upload verbal
     *
     * @param Request $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function uploadVerbalSubmit(Request $request, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;
        $request->validate(['upload_file' => ['required']]);
        $this->pksService->uploadVerbal($id, $request->only('upload_file'));

        return ApplicationLayer::responseSuccess("/pks/{$id}", 'Upload Verbal PKS berhasil ditambahkan');
    }

    /**
     * Render form add document
     *
     * @param integer $id
     * @return Response
     */
    public function addDocument($beneficiary_id): Response
    {
        $beneficiary_id = (int) $beneficiary_id;
        $this->beneficiaryService->findById($beneficiary_id);

        return Inertia::render('MasterData/Beneficiaries/Documents/FormBeneficiaryDocument', [
            'beneficiaryId' => $beneficiary_id
        ]);
    }

    /**
     * Render form edit document
     *
     * @param string $beneficiary_id
     * @param string $document_id
     * @return Response
     */
    public function editDocument($beneficiary_id, $document_id): Response
    {
        $beneficiary_id = (int) $beneficiary_id;
        $this->beneficiaryService->findById($beneficiary_id);
        $supportDocument = $this->supportDocumentService->findById((int) $document_id);

        return Inertia::render('MasterData/Beneficiaries/Documents/Edit', [
            'supportDocument' => new SupportDocumentResource($supportDocument),
            'beneficiaryId' => $beneficiary_id
        ]);
    }
}
