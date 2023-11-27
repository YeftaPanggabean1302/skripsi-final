<?php

namespace App\Http\Controllers\Bast;

use App\Domain\ActivityLog\Services\BastLogService;
use App\Domain\Proposal\Applications\BastCrudApplication;
use App\Domain\Proposal\Applications\BastIndexApplication;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Proposal\Bast\BastApprovalRequest;
use App\Http\Requests\Proposal\Bast\BastCreateAutosaveRequest;
use App\Http\Requests\Proposal\Bast\BastCreateRequest;
use App\Http\Requests\Proposal\Bast\BastFinalUploadRequest;
use App\Http\Requests\Proposal\Bast\BastUpdateRequest;
use App\Http\Resources\Notification\ReminderLog\ReminderLogResource;
use App\Http\Resources\Proposal\Bast\BastDetailResource;
use App\Http\Resources\Proposal\Bast\BastEditResource;
use App\Http\Resources\Proposal\Bast\BastIndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class BastController extends Controller
{
    public function __construct(
        private readonly BastIndexApplication $bastIndexApplication,
        private readonly BastCrudApplication $bastCrudApplication,
        private readonly BastLogService $bastLogService,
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
        $data = $this->bastIndexApplication->fetch($request);

        return Inertia::render('BAST/Index', [
            'data' => ((new BastIndexCollection($data->items))->additional(['meta' => $data->meta])),
            'statusList' => ProposalStatus::getValues()
        ]);
    }

    /**
     * Show create page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('BAST/CreateFinal', [
            'proposals' => $this->bastCrudApplication->getProcessedProposals(),
            'download_bast_template' => $this->bastCrudApplication->getFileLinkTemplateForm()
        ]);
    }

    public function autosavePage($id): Response 
    {
        $bast = $this->bastCrudApplication->find((int) $id);

        return Inertia::render('BAST/CreateAutosave', [
            'data' => new BastEditResource($bast),
            'id' => $bast->id,
            'proposals' => $this->bastCrudApplication->getProcessedProposals($bast->proposal_id),
            'download_bast_template' => $this->bastCrudApplication->getFileLinkTemplateForm()
        ]);
    }


    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show($id): Response
    {
        $bast = $this->bastCrudApplication->find((int) $id);

        return Inertia::render('BAST/Detail', [
            'data' => new BastDetailResource($bast),
            'logs' => $this->bastLogService->getBastLogs($bast->id),
            'attachmentLogs' => $this->bastLogService->getBastAttachmentsHistory($bast->id),
            'reminder_logs' => ReminderLogResource::collection($bast->reminderLogs()->get())->withoutWrapping(),
        ]);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit($id): Response
    {
        $bast = $this->bastCrudApplication->find((int) $id);

        return Inertia::render('BAST/EditFinal', [
            'data' => new BastEditResource($bast),
            'id' => $bast->id,
            'proposals' => $this->bastCrudApplication->getProcessedProposals($bast->proposal_id),
            'download_bast_template' => $this->bastCrudApplication->getFileLinkTemplateForm()
        ]);
    }

    /**
     * Show decision page
     *
     * @param int $id
     * @return Response
     */
    public function decision($id): Response
    {
        $props = [
            'options' => ['Approve', 'Feedback'],
            'id' => (int) $id,
        ];

        return Inertia::render('BAST/Decision', $props);
    }

    /**
     * Show final page
     *
     * @return Response
     * @param int $id
     */
    public function final($id): Response
    {
        return Inertia::render('BAST/Final', [
            'id' => (int) $id
        ]);
    }

    /**
     * Action create new data
     *
     * @param BastCreateRequest $request
     * @return Redirector|RedirectResponse
     */
    public function store(BastCreateRequest $request): Redirector|RedirectResponse
    {
        $latestBast = $this->bastCrudApplication->create($request, true);

        return ApplicationLayer::responseSuccess("/basts/{$latestBast->id}", 'Data Bast berhasil di tambahkan');
    }
    
    /**
     * Action create autosave
     *
     * @param BastCreateAutosaveRequest $request
     * @return JsonResponse
     */
    public function autosave(BastCreateAutosaveRequest $request): JsonResponse
    {
        $latestBast = $this->bastCrudApplication->createOrUpdateAutosave($request, true);

        return ApplicationLayer::responseJsonSuccess((new BastDetailResource($latestBast))->toArray($request));
    }

    /**
     * Action update exists data
     *
     * @param BastUpdateRequest $request
     * @param int $id
     * @return Redirector|RedirectResponse
     */
    public function update(BastUpdateRequest $request, $id): Redirector|RedirectResponse
    {
        $this->bastCrudApplication->update((int) $id, $request, true);

        return ApplicationLayer::responseSuccess("/basts/{$id}", 'Data bast berhasil di perbaharui');
    }

    /**
     * Aksi approval bast
     *
     * @param BastApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(BastApprovalRequest $request, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;
        $this->bastCrudApplication->find($id);

        if ($request->input('is_approve')) {
            $this->bastCrudApplication->approved($id);
        } else {
            $this->bastCrudApplication->feedback($request, $id);
        }

        $label = $request->input('is_approve') ? 'disetujui' : 'dikembalikan';

        return ApplicationLayer::responseSuccess("/basts/{$id}", "Bast berhasil {$label}");
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param BastFinalUploadRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(BastFinalUploadRequest $request, $id): RedirectResponse|Redirector
    {
        $id = (int) $id;
        $this->bastCrudApplication->finalUpload($request, $id);

        return ApplicationLayer::responseSuccess("/basts/{$id}", "Final upload Bast berhasil");
    }

    /**
     * Aksi ini untuk delete data
     *
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function delete($id): RedirectResponse|Redirector
    {
        $id = (int) $id;
        $selectedProposalId = $this->bastCrudApplication->find($id)->proposal_id;
        $this->bastCrudApplication->delete($id, $selectedProposalId);

        return ApplicationLayer::responseSuccess("/basts", "Data Bast berhasil di hapus");
    }
}
