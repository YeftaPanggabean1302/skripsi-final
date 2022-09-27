<?php

namespace App\Http\Controllers\SPM;

use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use Illuminate\Routing\Redirector;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use App\Http\Requests\DataTableRequest;

class SpmController extends Controller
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
        return Inertia::render('SPM/Index');
    }

    /**
     * Show create page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('SPM/Create');
    }


    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        
        return Inertia::render('SPM/Detail');
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
      
        return Inertia::render('SPM/Edit');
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

        return Inertia::render('SPM/Decision', $props);
    }

    /**
     * Show final page
     *
     * @return Response
     * @param int $id
     */
    public function final(): Response
    {
        return Inertia::render('SPM/Final');
    }

     /**
     * Action create new data
     *
     * @param SPMCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
    
        return ApplicationLayer::responseSuccess('/spms', 'Data SPM berhasil di tambahkan');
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
        return ApplicationLayer::responseSuccess('/spms', 'Data SPM berhasil di perbaharui');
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
        return ApplicationLayer::responseSuccess("/spms/{$id}", "SPM berhasil {$label}");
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
        return ApplicationLayer::responseSuccess("/spm/{$id}", "Final upload SPM berhasil");
    }
}
