<?php

namespace App\Http\Controllers\Component;

use App\Domain\Transaction\Services\DraftPksService;
use App\Http\Controllers\Controller;
use App\Http\Resources\Component\AutoField\DetailPksResource;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuthFieldController extends Controller
{
    public function __construct(
        private readonly DraftPksService $draftPksService,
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
}
