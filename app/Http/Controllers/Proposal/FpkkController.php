<?php

namespace App\Http\Controllers\Proposal;

use Inertia\Inertia;
use Inertia\Response;
use App\Shareds\ApplicationLayer;
use Illuminate\Routing\Redirector;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use App\Domain\Common\Enums\PhaseStatus;
use App\Http\Requests\DataTableRequest;
use App\Domain\MasterData\Models\Headcount;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Http\Requests\Proposal\Fpkk\FpkkCreateRequest;
use App\Http\Requests\Proposal\Fpkk\FpkkUpdateRequest;
use App\Http\Resources\Proposal\Fpkk\FpkkEditResource;
use App\Http\Requests\Proposal\Fpkk\FpkkApprovalRequest;
use App\Http\Resources\Proposal\Fpkk\FpkkDetailResource;
use App\Domain\Proposal\Applications\FpkkCrudApplication;
use App\Http\Resources\Proposal\Fpkk\FpkkIndexCollection;
use App\Domain\Proposal\Applications\FpkkIndexApplication;
use App\Http\Resources\Proposal\Fpkk\CurrentPhaseResource;
use App\Http\Requests\Proposal\Fpkk\FpkkFinalUploadRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountCreateRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountUpdateRequest;
use App\Http\Requests\MasterData\Headcount\HeadcountApprovalRequest;
use App\Http\Resources\MasterData\Headcount\HeadcountDetailResource;

class FpkkController extends Controller
{
    public function __construct(
        private readonly FpkkIndexApplication $fpkkIndexApplication,
        private readonly FpkkCrudApplication $fpkkCrudApplication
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
        $data = $this->fpkkIndexApplication->fetch($request);

        return Inertia::render('FPKK/Index', [
            'data' => ((new FpkkIndexCollection($data->items))->additional(['meta' => $data->meta])),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('FPKK/Create', [
            'proposals' => $this->fpkkCrudApplication->getProcessedProposals(),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function createHeadcount(int $id): Response
    {
        $fpkk = $this->fpkkCrudApplication->find($id);

        return Inertia::render('FPKK/Headcount/Create', [
            'fpkk' => $fpkk,
        ]);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        $fpkkData = $this->fpkkCrudApplication->find($id);
        $headcountData = Headcount::where('fpkk_id', $id)->first();
        $currentPhase = $fpkkData->phases()->where('status', PhaseStatus::FEEDBACK)->first();

        $props = [
            'data' => new FpkkDetailResource($fpkkData),
            'headcountData' => $headcountData ? new HeadcountDetailResource($headcountData) : null,
            'currentPhase' => $currentPhase ? new CurrentPhaseResource($currentPhase) : null,
        ];

        return Inertia::render('FPKK/Detail', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id): Response
    {
        $fpkkData = $this->fpkkCrudApplication->find($id);

        if (!$fpkkData->status == ProposalStatus::DRAFT || !$fpkkData->status == ProposalStatus::FEEDBACK) {
            abort(404);
        }

        $props = [
            'data' => new FpkkEditResource($fpkkData),
            'proposals' => $this->fpkkCrudApplication->getProcessedProposals(),
        ];

        return Inertia::render('FPKK/Edit', $props);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function editHeadcount(int $id): Response
    {
        $fpkk = $this->fpkkCrudApplication->find($id);

        $props = [
            'data' => new HeadcountDetailResource(Headcount::where('fpkk_id', $id)->first()),
            'fpkk' => $fpkk,
        ];

        return Inertia::render('FPKK/Headcount/Edit', $props);
    }


    /**
     * Show approval page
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

        return Inertia::render('FPKK/Approval', $props);
    }


    /**
     * Show headcount approval page
     *
     * @param int $id
     * @return Response
     */
    public function decisionHeadcount(int $id): Response
    {
        $props = [
            'options' => ['Approve', 'Feedback'],
            'id' => $id
        ];

        return Inertia::render('FPKK/Headcount/Approval', $props);
    }

    /**
     * Show approval page
     *
     * @param int $id
     * @return Response
     */
    public function headcountDecision(int $id): Response
    {
        $props = [
            'options' => ['Approve', 'Feedback'],
            'id' => $id
        ];

        return Inertia::render('FPKK/Approval', $props);
    }

    /**
     * Action create new data
     *
     * @param FpkkCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function store(FpkkCreateRequest $request): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->fpkkCrudApplication->create($request);

        return ApplicationLayer::responseSuccess('/fpkks', 'Data fpkk berhasil di tambahkan dengan status ' . $request['status'] . ' fpkk');
    }

    /**
     * Action create new data
     *
     * @param HeadcountCreateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function storeHeadcount(HeadcountCreateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->fpkkCrudApplication->createHeadcount($request, $id);

        return ApplicationLayer::responseSuccess("/fpkks/{$id}", 'Data headcount berhasil ditambahkan');
    }

    /**
     * Action update exists data
     *
     * @param FpkkUpdateRequest $request
     * @param int $id
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function update(FpkkUpdateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->fpkkCrudApplication->update($id, $request);

        return ApplicationLayer::responseSuccess("/fpkks/{$id}", 'Data memo penyaluran berhasil di perbaharui');
    }

    /**
     * Action update data
     *
     * @param HeadcountUpdateRequest $request
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public function updateHeadcount(HeadcountUpdateRequest $request, int $id): \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
    {
        $this->fpkkCrudApplication->updateHeadcount($request, $id);

        return ApplicationLayer::responseSuccess("/fpkks/{$id}", 'Data headcount berhasil di perbaharui');
    }

     /**
     * Aksi approval penyaluran memo
     *
     * @param FpkkApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function approval(FpkkApprovalRequest $request, int $id): RedirectResponse|Redirector
    {
        if ($request->input('is_approve')) {
            $this->fpkkCrudApplication->approved($request, $id);
        } else {
            $this->fpkkCrudApplication->feedback($request, $id);
        }

        return ApplicationLayer::responseSuccess("/fpkks/{$id}", 'Data fpkk berhasil di approve');
    }

    /**
     * Aksi approval penyaluran memo
     *
     * @param HeadcountApprovalRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function headcountApproval(HeadcountApprovalRequest $request ,int $id): RedirectResponse|Redirector
    {
        if ($request->input('is_approve')) {
            $this->fpkkCrudApplication->approvedHeadcount($id);
        } else {
            $this->fpkkCrudApplication->feedbackHeadcount($id, $request);
        }

        return ApplicationLayer::responseSuccess("/fpkks/{$id}", 'Data headcount berhasil di approve');
    }

    /**
     * Aksi ini untuk menjalankan proses final upload
     *
     * @param FpkkFinalUploadRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function finalUpload(FpkkFinalUploadRequest $request, int $id): RedirectResponse|Redirector
    {
        $this->fpkkCrudApplication->finalUpload($request, $id);

        return ApplicationLayer::responseSuccess("/fpkk/{$id}", "Final upload penyaluran memo berhasil");
    }
}
