<?php

namespace App\Http\Controllers\Component;

use App\Domain\MasterData\Services\LocationService;
use App\Domain\Proposal\Services\ProposalService;
use App\Domain\Transaction\Services\DraftPksService;
use App\Http\Controllers\Controller;
use App\Http\Resources\Component\AutoField\DetailPksResource;
use App\Http\Resources\Component\AutoField\DetailProposalMonitoringProgramResource;
use App\Http\Resources\Component\AutoField\DetailProposalPksResource;
use App\Http\Resources\Component\AutoField\DetailProposalProgramMonitoringResource;
use App\Http\Resources\Component\AutoField\DetailProposalSpmResource;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AutoFieldController extends Controller
{
    public function __construct(
        private readonly DraftPksService $draftPksService,
        private readonly ProposalService $proposalService,
        private readonly LocationService $locationService,
    )
    {
    }

    /**
     * Get detail data pks by pks_id
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function detailPks(Request $request)
    {
        $request->validate([
            'pks_id' => ['required']
        ]);

        return ApplicationLayer::responseJsonSuccess(
            (new DetailPksResource($this->draftPksService->findById($request->pks_id)))
                ->toArray($request)
        );
    }

    /**
     * Get detail data proposal pks by proposal_id
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function detailProposalPks(Request $request)
    {
        $request->validate([
            'proposal_id' => ['required']
        ]);

        $data = $this->proposalService->findById($request->proposal_id);

        return ApplicationLayer::responseJsonSuccess(
            (new DetailProposalPksResource($data))->toArray($request)
        );
    }

    /**
     * Get detail data proposal program monitoring by proposal_id
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function detailProposalProgramMonitoring(Request $request)
    {
        $request->validate([
            'proposal_id' => ['required']
        ]);

        $data = $this->proposalService->findById($request->proposal_id);

        return ApplicationLayer::responseJsonSuccess(
            (new DetailProposalProgramMonitoringResource($data))->toArray($request)
        );
    }

    /**
     * Get detail data proposal spm by proposal_id
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function detailProposalSpm(Request $request)
    {
        $request->validate([
            'proposal_id' => ['required']
        ]);

        $data = $this->proposalService->findById($request->proposal_id);

        return ApplicationLayer::responseJsonSuccess(
            (new DetailProposalSpmResource($data))->toArray($request)
        );
    }

    /**
     * Get detail data proposal spm by proposal_id
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function detailProposalMonitoringProgram(Request $request)
    {
        $request->validate([
            'proposal_id' => ['required']
        ]);

        $data = $this->proposalService->findById($request->proposal_id);

        return ApplicationLayer::responseJsonSuccess(
            (new DetailProposalMonitoringProgramResource($data))->toArray($request)
        );
    }

    /**
     * Get region by location id
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function getRegionByLocation(Request $request)
    {
        $request->validate([
            'location_id' => ['required']
        ]);

        $data = $this->locationService->findById((int)$request->location_id);

        return ApplicationLayer::responseJsonSuccess([
            'region' => $data->region,
        ]);
    }
}
