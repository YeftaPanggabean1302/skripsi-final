<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\Transaction\Applications\LegalReviewCrudApplication;
use App\Domain\Transaction\Applications\LegalReviewIndexApplication;
use App\Domain\Transaction\Applications\LegalReviewSubmissionCrudApplication;
use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Services\LegalReviewService;
use App\Http\Controllers\Controller;
use App\Http\Requests\Approval\FormApprovalRequest;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Transaction\LegalReview\FormCreateAutosaveRequest;
use App\Http\Requests\Transaction\LegalReview\FormCreateRequest;
use App\Http\Requests\Transaction\LegalReview\FormUpdateRequest;
use App\Http\Requests\Transaction\LegalReviewSubmission\FormUploadFinalRequest;
use App\Http\Resources\Transaction\LegalReview\DetailResource;
use App\Http\Resources\Transaction\LegalReview\EditResource;
use App\Http\Resources\Transaction\LegalReview\IndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class LegalReviewController extends Controller
{
    public function __construct(
        private readonly LegalReviewIndexApplication $legalReviewIndexApplication,
        private readonly LegalReviewCrudApplication $legalReviewCrudApplication,
        private readonly LegalReviewSubmissionCrudApplication $legalReviewSubmissionCrudApplication,
        private readonly LegalReviewService $legalReviewService,
    ) {
    }

    /**
     * Menampilkan halaman index
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request)
    {
        $data = $this->legalReviewIndexApplication->fetch($request);

        return Inertia::render('Legalization/LegalReview/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
            'status_options' => convertToSelectOptions(LegalReviewStatus::getValues()),
        ]);
    }

    /**
     * Menampilkan halaman form create
     *
     * @return Response
     */
    public function create()
    {
        return Inertia::render('Legalization/LegalReview/Create', [
            'select_option_legal_review_submissions' => convertToSelectOptions(
                $this->legalReviewSubmissionCrudApplication->queryDataByUserId(true)->get(),
                'id',
                'submission_number'
            ),
            'download_template_legal_review' => getFileLinkTemplateForm(TemplateFormNameType::LEGAL_REVIEW),
        ]);
    }

    /**
     * Menampilkan halaman detail berdasarkan ID
     *
     * @param int $id
     * @return Response
     */
    public function show($id)
    {
        $legalReview = $this->legalReviewCrudApplication->find((int) $id);

        return Inertia::render('Legalization/LegalReview/Detail', [
            'data' => new DetailResource($legalReview),
            'download_template_legal_review' => getFileLinkTemplateForm(TemplateFormNameType::LEGAL_REVIEW),
        ]);
    }

    /**
     * Menampilkan halaman edit berdasarkan ID
     *
     * @param int $id
     * @return Response
     */
    public function edit($id)
    {
        $legalReview = $this->legalReviewCrudApplication->find((int) $id);
        abort_if(!in_array($legalReview->status, [LegalReviewStatus::DRAFT, LegalReviewStatus::FEEDBACK_LEGAL_REVIEW, LegalReviewStatus::PROCESS_UPDATE_PKS]), 404);

        return Inertia::render('Legalization/LegalReview/Edit', [
            'data' => new EditResource($legalReview),
            'select_option_legal_review_submissions' => convertToSelectOptions(
                $this->legalReviewSubmissionCrudApplication->queryDataByUserId(
                    $legalReview->legal_review_submission_id === null
                )->get(),
                'id',
                'submission_number'
            ),
            'download_template_legal_review' => getFileLinkTemplateForm(TemplateFormNameType::LEGAL_REVIEW),
        ]);
    }

    /**
     * Menampilkan halaman revisi berdasarkan ID
     *
     * @param int $id
     * @return Response
     */
    public function revision($id)
    {
        $legalReview = $this->legalReviewCrudApplication->find((int) $id);
        abort_if(!in_array($legalReview->status, [LegalReviewStatus::DRAFT, LegalReviewStatus::FEEDBACK_LEGAL_REVIEW]), 404);

        return Inertia::render('Legalization/LegalReview/Revision', [
            'data' => new EditResource($legalReview),
            'select_option_legal_review_submissions' => convertToSelectOptions(
                $this->legalReviewSubmissionCrudApplication->queryDataByUserId()->get(),
                'id',
                'submission_number'
            ),
        ]);
    }

    /**
     * Menampilkan halaman decision
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function decision($id)
    {
        $legalReview = $this->legalReviewCrudApplication->find((int) $id);

        return Inertia::render('Legalization/LegalReview/Decision', [
            'id' => $legalReview->id
        ]);
    }


    /**
     * Menampilkan halaman final
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function final($id)
    {
        $legalReview = $this->legalReviewCrudApplication->find((int) $id);
        abort_if($legalReview->status !== LegalReviewStatus::LEGAL_REVIEW_UPLOAD_FINAL, 404);

        return Inertia::render('Legalization/LegalReview/Final', [
            'id' => $legalReview->id
        ]);
    }

    /**
     * Aksi untuk menjalankan proses final upload
     *
     * @param FormUploadFinalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function uploadFinal(FormUploadFinalRequest $request, $id)
    {
        $legalReview = $this->legalReviewCrudApplication->find((int) $id);
        $this->legalReviewService->uploadFinal($legalReview, $request->validated());

        return ApplicationLayer::responseSuccess("/legal-reviews/{$legalReview->id}", 'Upload final legal review berhasil ditambahkan');
    }

    /**
     * Aksi untuk menyimpan data baru
     *
     * @param FormCreateRequest $request
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function store(FormCreateRequest $request)
    {
        $legalReview = $this->legalReviewCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/legal-reviews/{$legalReview->id}", 'Legal review berhasil dibuat');
    }

    /**
     * Aksi untuk memperbaharui data berdasarkan ID
     *
     * @param FormUpdateRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function update(FormUpdateRequest $request, $id)
    {
        $id = (int) $id;
        $this->legalReviewCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/legal-reviews/{$id}", 'Legal review berhasil diperbaharui');
    }

    /**
     * Aksi ini untuk melakukan persetujuan data
     *
     * @param FormApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(FormApprovalRequest $request, $id)
    {
        $legalReview = $this->legalReviewCrudApplication->find((int) $id);

        if ($request->input('approve') === ApprovalState::APPROVED) {
            $this->legalReviewService->approved($legalReview);
        } elseif ($request->input('approve') === ApprovalState::FEEDBACK) {
            $this->legalReviewService->feedback($legalReview, $request->input('notes'));
        }

        return ApplicationLayer::responseSuccess("/legal-reviews/{$legalReview->id}", 'Legal review berhasil diubah dengan status ' . $request->input('approve'));
    }

    /**
     * Aksi hapus legal review
     *
     * @param integer $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function delete($id): RedirectResponse|Redirector
    {
        $this->legalReviewCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess("/legal-reviews", 'Legal review berhasil dihapus.');
    }

    public function autosave(FormCreateAutosaveRequest $request): JsonResponse
    {
        $legalReview = $this->legalReviewCrudApplication->createOrUpdateAutosave($request);

        return ApplicationLayer::responseJsonSuccess([
            'id' => $legalReview->id,
        ]);
    }

    public function createAutosavePage($id): Response
    {
        $legalReview = $this->legalReviewCrudApplication->find((int) $id);
        abort_if(!in_array($legalReview->status, [LegalReviewStatus::DRAFT, LegalReviewStatus::FEEDBACK_LEGAL_REVIEW, LegalReviewStatus::PROCESS_UPDATE_PKS]), 404);

        return Inertia::render('Legalization/LegalReview/CreateAutoSave', [
            'data' => new EditResource($legalReview),
            'select_option_legal_review_submissions' => convertToSelectOptions(
                $this->legalReviewSubmissionCrudApplication->queryDataByUserId()->get(),
                'id',
                'submission_number'
            ),
            'download_template_legal_review' => getFileLinkTemplateForm(TemplateFormNameType::LEGAL_REVIEW),
        ]);
    }
}
