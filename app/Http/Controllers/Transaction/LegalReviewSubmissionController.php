<?php

namespace App\Http\Controllers\Transaction;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\IAM\Services\UserService;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\Transaction\Applications\LegalReviewSubmissionCrudApplication;
use App\Domain\Transaction\Applications\LegalReviewSubmissionIndexApplication;
use App\Domain\Transaction\Applications\DraftPksIndexApplication;
use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Enums\LegalReviewSubmissionStatus;
use App\Domain\Transaction\Enums\PksStatusEnum;
use App\Domain\Transaction\Services\LegalReviewSubmissionService;
use App\Http\Controllers\Controller;
use App\Http\Requests\Approval\FormApprovalRequest;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Transaction\LegalReviewSubmission\FormAddPicDhRequest;
use App\Http\Requests\Transaction\LegalReviewSubmission\FormCreateAutosaveRequest;
use App\Http\Requests\Transaction\LegalReviewSubmission\FormCreateRequest;
use App\Http\Requests\Transaction\LegalReviewSubmission\FormUpdateRequest;
use App\Http\Requests\Transaction\LegalReviewSubmission\FormUploadFinalRequest;
use App\Http\Resources\Transaction\LegalReviewSubmission\DetailResource;
use App\Http\Resources\Transaction\LegalReviewSubmission\EditResource;
use App\Http\Resources\Transaction\LegalReviewSubmission\IndexCollection;
use App\Http\Resources\Transaction\LegalReviewSubmission\DraftPks\IndexCollection as DraftPksIndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class LegalReviewSubmissionController extends Controller
{
    public function __construct(
        private readonly LegalReviewSubmissionIndexApplication $legalReviewSubmissionIndexApplication,
        private readonly LegalReviewSubmissionCrudApplication  $legalReviewSubmissionCrudApplication,
        private readonly LegalReviewSubmissionService          $legalReviewSubmissionService,
        private readonly DraftPksIndexApplication              $draftPksIndexApplication,
        private readonly UserService                           $userService,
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
        $data = $this->legalReviewSubmissionIndexApplication->fetch($request);

        return Inertia::render('Legalization/LegalReviewSubmission/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
            'status_options' => convertToSelectOptions(LegalReviewSubmissionStatus::getValues()),
        ]);
    }

    /**
     * Menampilkan halaman form create
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function create(DataTableRequest $request)
    {
        $listDraftPks = $this->draftPksIndexApplication->fetchHasBeenAssign($request);

        return Inertia::render('Legalization/LegalReviewSubmission/Create', [
            'list_draft_pks' => (new DraftPksIndexCollection($listDraftPks->items))->additional(['meta' => $listDraftPks->meta]),
            'download_template_legal_review_submission' => getFileLinkTemplateForm(TemplateFormNameType::MEMO_REQUEST_LEGAL_REVIEW),
        ]);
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
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/legal-review-submissions/{$legalReviewSubmission->id}", 'Pengajuan legal review berhasil dibuat');
    }

    /**
     * Halaman autosave
     *
     * @param DataTableRequest $request
     * @param int $id
     * @return Response
     * @throws \Throwable
     */
    public function createAutosavePage(DataTableRequest $request, $id): Response
    {
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->find((int) $id);
        abort_if(!in_array($legalReviewSubmission->status, [LegalReviewSubmissionStatus::DRAFT, LegalReviewSubmissionStatus::FEEDBACK_LEGAL_REVIEW_REQUEST, LegalReviewSubmissionStatus::CREATED_LEGAL_REVIEW]), 404);
        $listDraftPks = $this->draftPksIndexApplication->fetchHasBeenAssign($request);

        return Inertia::render('Legalization/LegalReviewSubmission/CreateAutoSave', [
            'data' => new EditResource($legalReviewSubmission),
            'list_draft_pks' => (new DraftPksIndexCollection($listDraftPks->items))->additional(['meta' => $listDraftPks->meta]),
            'download_template_legal_review_submission' => getFileLinkTemplateForm(TemplateFormNameType::MEMO_REQUEST_LEGAL_REVIEW),
        ]);
    }

    /**
     * Aksi untuk menyimpan autosave
     *
     * @param FormCreateAutosaveRequest $request
     * @return JsonResponse
     * @throws \Throwable
     */
    public function autosave(FormCreateAutosaveRequest $request): JsonResponse
    {
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->createOrUpdateAutosave($request);

        return ApplicationLayer::responseJsonSuccess((new DetailResource($legalReviewSubmission))->toArray($request));
    }

    /**
     * Menampilkan halaman edit berdasarkan ID
     *
     * @param DataTableRequest $request
     * @param int $id
     * @return Response
     */
    public function edit(DataTableRequest $request, $id)
    {
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->find((int) $id);
        abort_if(!in_array($legalReviewSubmission->status, [LegalReviewSubmissionStatus::DRAFT, LegalReviewSubmissionStatus::FEEDBACK_LEGAL_REVIEW_REQUEST, LegalReviewSubmissionStatus::CREATED_LEGAL_REVIEW]), 404);
        $listDraftPks = $this->draftPksIndexApplication->fetchHasBeenAssign($request);

        return Inertia::render('Legalization/LegalReviewSubmission/Edit', [
            'data' => new EditResource($legalReviewSubmission),
            'list_draft_pks' => (new DraftPksIndexCollection($listDraftPks->items))->additional(['meta' => $listDraftPks->meta]),
            'download_template_legal_review_submission' => getFileLinkTemplateForm(TemplateFormNameType::MEMO_REQUEST_LEGAL_REVIEW),
        ]);
    }

    /**
     * Menampilkan halaman decision
     *
     * @param int $id
     * @return Response
     */
    public function decision($id)
    {
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->find((int) $id);

        return Inertia::render('Legalization/LegalReviewSubmission/Decision', [
            'id' => $legalReviewSubmission->id,
        ]);
    }

    /**
     * Menampilkan halaman revisi berdasarkan ID
     *
     * @param DataTableRequest $request
     * @param int $id
     * @return Response
     */
    public function revision(DataTableRequest $request, $id)
    {
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->find((int) $id);
        abort_if(!in_array($legalReviewSubmission->status, [LegalReviewSubmissionStatus::DRAFT, LegalReviewSubmissionStatus::FEEDBACK_LEGAL_REVIEW_REQUEST]), 404);
        $listDraftPks = $this->draftPksIndexApplication->fetch($request);

        return Inertia::render('Legalization/LegalReviewSubmission/Revision', [
            'data' => new EditResource($legalReviewSubmission),
            'list_draft_pks' => (new DraftPksIndexCollection($listDraftPks->items))->additional(['meta' => $listDraftPks->meta]),
        ]);
    }

    /**
     * Menampilkan halaman final
     *
     * @param int $id
     * @return Response
     */
    public function final($id)
    {
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->find((int) $id);

        return Inertia::render('Legalization/LegalReviewSubmission/Final', [
            'id' => $legalReviewSubmission->id,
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
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->find((int) $id);
        $this->legalReviewSubmissionService->uploadFinal($legalReviewSubmission, $request->validated());

        return ApplicationLayer::responseSuccess("/legal-review-submissions/{$legalReviewSubmission->id}", 'Upload final pengajuan legal review berhasil ditambahkan');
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
        $this->legalReviewSubmissionCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/legal-review-submissions/{$id}", 'Pengajuan legal review berhasil diperbaharui');
    }

    /**
     * Menampilkan halaman detail berdasarkan ID
     *
     * @param DataTableRequest $request
     * @param int $id
     * @return Response
     */
    public function show(DataTableRequest $request, $id)
    {
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->find((int) $id);
        $listDraftPks = $this->draftPksIndexApplication->fetch($request, [...PksStatusEnum::getValues(), LegalReviewStatus::PROCESS_UPDATE_PKS]);

        $users = $this->userService->getUsersByRoleName(RoleList::DH_PIC)->get(['id', 'name']);

        return Inertia::render('Legalization/LegalReviewSubmission/Detail', [
            'data' => new DetailResource($legalReviewSubmission),
            'approval_state_options' => convertToSelectOptions([ApprovalState::APPROVED, ApprovalState::FEEDBACK]),
            'list_draft_pks' => (new DraftPksIndexCollection($listDraftPks->items))->additional(['meta' => $listDraftPks->meta]),
            'download_template_legal_review_submission' => getFileLinkTemplateForm(TemplateFormNameType::MEMO_REQUEST_LEGAL_REVIEW),
            'user_pic_options' => convertToSelectOptions($users, 'id', 'name'),
        ]);
    }

    /**
     * Aksi ini untuk melakukan persetujuan data
     *
     * @param FormApprovalRequest $request
     * @param int $id
     * @return Redirector|RedirectResponse
     * @throws \Throwable
     */
    public function approval(FormApprovalRequest $request, $id)
    {
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->find((int) $id);

        if ($request->input('approve') === ApprovalState::APPROVED) {
            $this->legalReviewSubmissionService->approved($legalReviewSubmission);
        } elseif ($request->input('approve') === ApprovalState::FEEDBACK) {
            $this->legalReviewSubmissionService->feedback($legalReviewSubmission, $request->input('notes'));
        }

        return ApplicationLayer::responseSuccess("/legal-review-submissions/{$legalReviewSubmission->id}", 'Pengajuan legal review berhasil diubah dengan status ' . $request->input('approve'));
    }

    /**
     * Aksi ini untuk set user PIC DH per data draft PKS
     *
     * @param FormAddPicDhRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function addPicDh(FormAddPicDhRequest $request, $id)
    {
        $legalReviewSubmission = $this->legalReviewSubmissionCrudApplication->find((int) $id);
        $this->legalReviewSubmissionService->submitPicDh($legalReviewSubmission, $request->validated());

        return ApplicationLayer::responseSuccess("/legal-review-submissions/{$legalReviewSubmission->id}", 'Pengajuan legal review berhasil diubah dengan status ' . $legalReviewSubmission->status);
    }

    /**
     * Aksi ini untuk melakukan hapus data
     *
     * @param integer $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function delete($id)
    {
        $this->legalReviewSubmissionCrudApplication->delete((int) $id);

        return ApplicationLayer::responseSuccess("/legal-review-submissions", 'Pengajuan legal review berhasil dihapus');
    }
}
