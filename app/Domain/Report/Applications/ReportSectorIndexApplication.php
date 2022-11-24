<?php

namespace App\Domain\Report\Applications;

use App\Domain\Dashboard\Services\DateFilterService;
use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Proposal\Models\Proposal;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
use Illuminate\Support\Facades\DB;

class ReportSectorIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
    ];

    public function __construct(
        private Sector $sector,
        private Proposal $proposal,
    ) {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $dateFilterService = new DateFilterService((int) $request->year, $request->sub_period);
        [$startDate, $endDate] = $dateFilterService->getDateRange();
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');
        $isDateFilterPresent = $request->year || $request->sub_period;

        $proposalDateFilterQuery = function ($query) use ($startDate, $endDate) {
            return $query->whereBetween('created_at', [$startDate, $endDate]);
        };

        $queryData = $this->sector
            ->has('proposals')
            ->with([
                'proposals' => function ($query) use ($isDateFilterPresent, $proposalDateFilterQuery) {
                    $query->when($isDateFilterPresent, $proposalDateFilterQuery);
                    $query->where('is_rejected', false);
                    $query->withCount([
                        'proposalMemo',
                        'pks',
                        'bast',
                        'spm',
                        'fpkk',
                        'programMonitoring',
                    ]);
                    $query->where('type', ProposalType::TJSL);
                },
                'proposals.programMonitoring' => function ($query) {
                    $query->select('*');
                }
            ])
            ->withCount([
                'proposals as assessment_count' => function ($query) use ($isDateFilterPresent, $proposalDateFilterQuery) {
                    $query->when($isDateFilterPresent, $proposalDateFilterQuery);
                    $query->where('phase', ProposalPhaseType::ASSESSMENT)->where('is_rejected', false);
                },
                'proposals as fsa_count' => function ($query) use ($isDateFilterPresent, $proposalDateFilterQuery) {
                    $query->when($isDateFilterPresent, $proposalDateFilterQuery);
                    $query->where('phase', ProposalPhaseType::FSA)->where('is_rejected', false);
                },
                'proposals as survey_count' => function ($query) use ($isDateFilterPresent, $proposalDateFilterQuery) {
                    $query->when($isDateFilterPresent, $proposalDateFilterQuery);
                    $query->where('phase', ProposalPhaseType::SURVEY)->where('is_rejected', false);
                },
                'proposals as rejected' => function ($query) use ($isDateFilterPresent, $proposalDateFilterQuery) {
                    $query->when($isDateFilterPresent, $proposalDateFilterQuery);
                    $query->where('is_rejected', true);
                }
            ])
            ->when($request->search, function ($query, $search) {
                return $query->where('sectors.name', 'like', "%{$search}%");
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Get select options for year from proposal data.
     *
     * @return array
     */
    public function yearOptions(): array
    {
        return convertToSelectOptions(
            $this->proposal
                ->select(DB::raw('YEAR(created_at) as year'))
                ->distinct()
                ->get()
                ->pluck('year')
                ->sort()
                ->toArray()
        );
    }

    /**
     * Get select options for sub-period.
     *
     * @return array
     */
    public function subPeriodOptions(): array
    {
        return convertToSelectOptions(DateFilterService::getSubPeriods());
    }
}
