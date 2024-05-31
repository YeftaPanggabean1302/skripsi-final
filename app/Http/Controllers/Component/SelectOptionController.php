<?php

namespace App\Http\Controllers\Component;

use App\Domain\IAM\Services\UserService;
use App\Domain\MasterData\Services\BeneficiaryService;
use App\Domain\MasterData\Services\LocationService;
use App\Domain\MasterData\Services\SectorService;
use App\Domain\MasterData\Services\StakeholderService;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\ReminderName;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Services\FpkkService;
use App\Domain\Proposal\Services\ProposalService;
use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Enums\PksStatusEnum;
use App\Domain\Transaction\Services\DraftPksService;
use App\Http\Controllers\Controller;
use App\Http\Requests\Component\SelectOptionLocationRequest;
use App\Http\Requests\Component\SelectOptionRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\JsonResponse;

/**
 * Docs request from frontend:
 * - Method: POST
 * - Request `keyword`: search from input
 * - Request `columns`: separate by comma if more than one column, etc: name,title,body
 * - Request `condition_column`: spesifik nama kolom
 * - Request `condition_value`: spesifik value dari nama kolom
 */
class SelectOptionController extends Controller
{
    public function __construct(
        private readonly SectorService      $sectorService,
        private readonly LocationService    $locationService,
        private readonly BeneficiaryService $beneficiaryService,
        private readonly StakeholderService $stakeholderService,
        private readonly ProposalService    $proposalService,
        private readonly UserService        $userService,
        private readonly DraftPksService    $draftPksService,
        private readonly FpkkService        $fpkkService,
    )
    {
    }

    /**
     * Component select options get data sectors by keyword
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function sectors(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'name');

        $query = $this->sectorService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->when($request->condition_column && $request->condition_value, fn($query) => $query->where($request->condition_column, $request->condition_value))
            ->where('year', date('Y'))
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', 'name');

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data locations by keyword
     *
     * @param SelectOptionLocationRequest $request
     * @return JsonResponse
     */
    public function locations(SelectOptionLocationRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'province');

        $keywords = null;
        // check keyword not null or empty
        if ($keyword) {
            $keywords = explode('-', $keyword);
        }

        $query = $this->locationService->model
            ->when($keywords, function ($query) use ($keywords, $concat) {
                return $query->where(function ($query) use ($keywords, $concat) {
                    foreach ($keywords as $keyword) {
                        $keyword = trim($keyword);
                        $query->whereRaw("{$concat} like '%{$keyword}%'");
                    }
                });
            })
            ->when($request->condition_column && $request->condition_value, fn($query) => $query->where($request->condition_column, $request->condition_value))
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', ['province', 'village', 'district', 'city', 'postal_code']);

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data beneficiaries by keyword
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function beneficiaries(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'company_name');

        $query = $this->beneficiaryService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->when($request->condition_column && $request->condition_value, fn($query) => $query->where($request->condition_column, $request->condition_value))
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', 'company_name');

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data stakeholder by keyword
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function stakeholders(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'department');

        $query = $this->stakeholderService->model
            ->select($request->columns ?? 'department')
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->when($request->condition_column && $request->condition_value, fn($query) => $query->where($request->condition_column, $request->condition_value))
            ->distinct()
            ->take(10)
            ->get();

        $columns = explode(',', $request->columns);
        $data = convertToSelectOptions($query, $columns[0], $columns);

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data stakeholder proposers by keyword
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function stakeholderProposers(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat('proposer');

        $query = $this->stakeholderService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->when($request->condition_column && $request->condition_value, fn($query) => $query->where($request->condition_column, $request->condition_value))
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', 'proposer');

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data proposal title by keyword
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function proposals(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'title');

        $query = $this->proposalService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->when($request->conditional_column && $request->conditional_value, fn($query) => $query->where($request->conditional_column, $request->conditional_value))
            ->where([['phase', ProposalStatus::DONE], ['is_usable', true]])
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', ['proposal_number', 'title']);

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data users name by keyword
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function users(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'name');

        $query = $this->userService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->when($request->conditional_column && $request->conditional_value, fn($query) => $query->where($request->conditional_column, $request->conditional_value))
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', 'name');

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data PKS number by keyword, legal_review_submission_id & user_id
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function pksFromSubmission(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'pks_number');

        $query = $this->draftPksService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->whereHas('legalReviewSubmissionPksUser', function ($query) use ($request) {
                $query
                    ->with(['legalReviews' => function ($query) {
                        $query->whereIn('status', [LegalReviewStatus::DRAFT. LegalReviewStatus::PROCESS_UPDATE_PKS]);
                    }])
                    ->when($request->has('is_create') && $request->is_create, fn($query) => $query->doesntHave('legalReviews'))
                    ->where('legal_review_submission_id', $request->legal_review_submission_id)
                    ->where('user_id', $request->user_id);
            })
            ->where('status', DraftPksStatusEnum::LEGAL_REVIEW_REQUEST)
            ->take(10)
            ->get();

        $data = $query->map(function ($row) {
            return [
                'label' => $row->proposal->proposal_number . ' - ' . $row->proposal->title,
                'value' => $row->id,
            ];
        })->toArray();

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data proposal title by keyword
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function proposalsHasBeneficiaryDocument(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'title');

        $query = $this->proposalService->model
            ->with([
                'beneficiary.beneficiaryDocument',
                'fpkk' => fn ($query) => $query
                    ->where('status', ProposalStatus::DONE)
                    ->where('allocated_budget', '>=', FpkkBudgetThreshold::ONE_HUNDRED_MILLION),
                'pks',
            ])
            ->has('beneficiary.beneficiaryDocument')
            ->doesntHave('pks', 'and', fn ($query) => $query->whereIn('status', [
                DraftPksStatusEnum::LEGAL_REVIEW_REQUEST,
                ...collect(PksStatusEnum::getValues())->except(PksStatusEnum::DRAFT)->toArray()
            ]))
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->whereHas('fpkk', fn ($query) => $query
                ->where('status', ProposalStatus::DONE)
                ->where('allocated_budget', '>=', FpkkBudgetThreshold::ONE_HUNDRED_MILLION)
            )
            ->when($request->conditional_column && $request->conditional_value, fn($query) => $query->where($request->conditional_column, $request->conditional_value))
            ->where('phase', ProposalStatus::DONE)
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', ['proposal_number', 'title']);

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data proposal title by keyword
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function proposalsSpmApproved(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'proposal_number');

        $query = $this->proposalService->model
            ->with('spm', 'programMonitoring')
            ->has('spm')
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->when($request->conditional_column && $request->conditional_value, fn($query) => $query->where($request->conditional_column, $request->conditional_value))
            ->whereHas('spm', fn($query) => $query->where('status', ProposalStatus::DONE))
            ->whereDoesntHave('programMonitoring')
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', ['proposal_number', 'title']);

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data proposal proposal_number by keyword
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function proposalsFpkkApproved(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'proposal_number');

        $query = $this->proposalService->model
            ->with([
                'fpkk' => fn($query) => $query
                    ->where('status', ProposalStatus::DONE)
                    ->where('allocated_budget', '>=', FpkkBudgetThreshold::ONE_HUNDRED_MILLION),
                'pks',
            ])
            ->has('fpkk')
            ->doesntHave('pks', 'and', fn($query) => $query->whereIn('status', [DraftPksStatusEnum::LEGAL_REVIEW_REQUEST, ...PksStatusEnum::getValues()]))
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->when($request->conditional_column && $request->conditional_value, fn($query) => $query->where($request->conditional_column, $request->conditional_value))
            ->whereHas('fpkk', fn($query) => $query
                ->where('status', ProposalStatus::DONE)
                ->where('allocated_budget', '>=', FpkkBudgetThreshold::ONE_HUNDRED_MILLION)
            )
            ->take(10)
            ->get();

        $data = convertToSelectOptions($query, 'id', ['proposal_number', 'title']);

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data users by module yang di notifikasi
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function tosByModule(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'name');

        $query = $this->userService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->when($request->module, function ($query, $module) {
                $roles = ModuleName::getRolesByModule($module);
                return $query->hasRoleName($roles)->hasPriviledgeApproved();
            })
            ->orderBy('role_id')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'name' => $item->name,
                    'role_name' => $item->role->name,
                ];
            });

        $data = convertToSelectOptions($query->toArray(), 'id', ['name', 'role_name']);

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get trigger by module yang di notifikasi
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function triggersByModule(SelectOptionRequest $request): JsonResponse
    {
        $data = convertToSelectOptions(ModuleName::getTriggerByModule($request->module));

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get data users by module yang di notifikasi
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function tosByReminderName(SelectOptionRequest $request): JsonResponse
    {
        $keyword = $request->keyword;
        $concat = resolveConcat($request->columns ?? 'name');

        $query = $this->userService->model
            ->when($keyword, function ($query) use ($keyword, $concat) {
                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->when($request->module, function ($query, $module) {
                $roles = ReminderName::getRolesByModule($module);
                return $query->hasRoleName($roles)->hasPriviledgeApproved();
            })
            ->orderBy('role_id')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'name' => $item->name,
                    'role_name' => $item->role->name,
                ];
            });

        $data = convertToSelectOptions($query->toArray(), 'id', ['name', 'role_name']);

        return ApplicationLayer::responseJsonSuccess($data);
    }

    /**
     * Component select options get proposals in fpkk
     *
     * @param SelectOptionRequest $request
     * @return JsonResponse
     */
    public function fpkkGetProposals(SelectOptionRequest $request): JsonResponse
    {
        $getProposals = $this->fpkkService->getProposalsData((int)$request->proposal_id);
        if ($request->has('search') && !empty($request->search)) {
            $getProposals = collect($getProposals)->filter(function ($row) use ($request) {
                return stripos($row['name'], $request->search) !== false;
            })->toArray();
        }

        $getProposals = collect($getProposals)->unique()->take(10)->values()->toArray();

        return ApplicationLayer::responseJsonSuccess($getProposals);
    }
}
