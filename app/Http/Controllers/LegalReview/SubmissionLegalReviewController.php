<?php

namespace App\Http\Controllers\LegalReview;

use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use Illuminate\Routing\Redirector;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use App\Http\Requests\DataTableRequest;

class SubmissionLegalReviewController extends Controller
{
    public function __construct(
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
        return Inertia::render('Legalization/SubmissionLegalReview/Index');
    }

    /**
     * Show create page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('Legalization/SubmissionLegalReview/Create');
    }


    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        
        return Inertia::render('Legalization/SubmissionLegalReview/Detail');
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
      
        return Inertia::render('Legalization/SubmissionLegalReview/Edit');
    }

    /**
     * Show decision page
     *
     * @param int $id
     * @return Response
     */
    public function decision(int $id): Response
    {
        $props = [
            'options' => ['Approve', 'Feedback'],
            'id' => $id
        ];

        return Inertia::render('Legalization/SubmissionLegalReview/Approval', $props);
    }

    /**
     * Show final page
     *
     * @return Response
     * @param int $id
     */
    public function final(): Response
    {
        return Inertia::render('Legalization/SubmissionLegalReview/Final');
    }

     /**
     * Action create new data
     *
     * @param SPMCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
    
        return ApplicationLayer::responseSuccess('/submission-legal-reviews', 'Data Pengajuan Legal Review berhasil di tambahkan');
    }

    /**
     * Action update exists data
     *
     * @param SPMUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        return ApplicationLayer::responseSuccess('/submission-legal-reviews', 'Data Pengajuan Legal Review berhasil di perbaharui');
    }

    /**
     * Aksi approval spm
     *
     * @param SPMApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(int $id): RedirectResponse|Redirector
    {
        // TODO change label
        $label = "disetujui";
        return ApplicationLayer::responseSuccess("/submission-legal-reviews/{$id}", "Pengajuan Legal Review berhasil {$label}");
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param SPMFinalUploadRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(): RedirectResponse|Redirector
    {
        return ApplicationLayer::responseSuccess("/submission-legal-reviews/{$id}", "Final upload Pengajuan Legal Review berhasil");
    }
}
