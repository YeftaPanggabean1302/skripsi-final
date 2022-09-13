<?php

namespace App\Http\Controllers\Component;

use App\Domain\MasterData\Services\BeneficiaryService;
use App\Domain\MasterData\Services\LocationService;
use App\Domain\MasterData\Services\SectorService;
use App\Http\Controllers\Controller;
use App\Http\Requests\Component\SelectOptionRequest;
use App\Shareds\ApplicationLayer;

/**
 * Docs request from frontend:
 * - Method: POST
 * - Request `keyword`: search from input
 * - Request `columns`: separate by comma if more than one column, etc: name,title,body
 */
class SelectOptionController extends Controller
{
    public function __construct(
        private readonly SectorService $sectorService,
        private readonly LocationService $locationService,
        private readonly BeneficiaryService $beneficiaryService,
    )
    {
    }

    /**
     * Component select options get data sectors by keyword
     *
     * @param SelectOptionRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function sectors(SelectOptionRequest $request): \Illuminate\Http\JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'name');

        $query = $this->sectorService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', 'name');

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data locations by keyword
     *
     * @param SelectOptionRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function locations(SelectOptionRequest $request): \Illuminate\Http\JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'province');

        $query = $this->locationService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', ['province', 'village', 'district', 'city', 'postal_code']);

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data beneficiaries by keyword
     *
     * @param SelectOptionRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function beneficiaries(SelectOptionRequest $request): \Illuminate\Http\JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'company_name');

        $query = $this->beneficiaryService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', ['company_name']);

        return ApplicationLayer::responseJsonSuccess($data);
    }
}
