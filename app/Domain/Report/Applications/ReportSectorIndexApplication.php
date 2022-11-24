<?php

namespace App\Domain\Report\Applications;

use App\Domain\Dashboard\Services\DateFilterService;
use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Proposal\Models\Proposal;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class ReportSectorIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
    ];

    /**
     * Indicates if the date filter query param is present
     *
     * @default `false`
     */
    protected bool $isDateFilterPresent = false;

    public function __construct(
        private DateFilterService $dateFilterService = new DateFilterService(),
    ) {
    }

    /**
     * Get the data query of sector index report.
     *
     * @param DataTableRequest $request
     * @param array $withRelations Set the relationships that should be eager loaded.
     * @return Builder|Model The query builder instance.
     */
    protected function getDataQuery(DataTableRequest $request, array $withRelations = []): Builder|Model
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        // Set the date filter presence.
        $this->isDateFilterPresent = $request->year || $request->sub_period;

        // Set the date filter service.
        $this->dateFilterService
            ->setYear((int) $request->year)
            ->setSubPeriod($request->sub_period);

        [$startDate, $endDate] = $this->dateFilterService->getDateRange();

        /**
         * Closure to get the filtered proposal query by the date filter.
         * @var \Closure
         */
        $proposalDateFilterQuery = function ($query) use ($startDate, $endDate) {
            return $query->whereBetween('created_at', [$startDate, $endDate]);
        };

        $withRelations = array_merge($withRelations, [
            'proposals' => function ($query) use ($proposalDateFilterQuery) {
                $query->when($this->isDateFilterPresent, $proposalDateFilterQuery);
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
            },
        ]);

        return Sector::has('proposals')
            ->with($withRelations)
            ->withCount([
                'proposals as assessment_count' => function ($query) use ($proposalDateFilterQuery) {
                    $query->when($this->isDateFilterPresent, $proposalDateFilterQuery);
                    $query->where('phase', ProposalPhaseType::ASSESSMENT)->where('is_rejected', false);
                },
                'proposals as fsa_count' => function ($query) use ($proposalDateFilterQuery) {
                    $query->when($this->isDateFilterPresent, $proposalDateFilterQuery);
                    $query->where('phase', ProposalPhaseType::FSA)->where('is_rejected', false);
                },
                'proposals as survey_count' => function ($query) use ($proposalDateFilterQuery) {
                    $query->when($this->isDateFilterPresent, $proposalDateFilterQuery);
                    $query->where('phase', ProposalPhaseType::SURVEY)->where('is_rejected', false);
                },
                'proposals as rejected' => function ($query) use ($proposalDateFilterQuery) {
                    $query->when($this->isDateFilterPresent, $proposalDateFilterQuery);
                    $query->where('is_rejected', true);
                }
            ])
            ->when($request->search, function ($query, $search) {
                return $query->where('sectors.name', 'like', "%{$search}%");
            })
            ->orderBy($sort, $order);
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        return Paginator::paginate(
            $this->getDataQuery($request),
            $request->page,
            $request->per_page
        );
    }

    /**
     * Get select options for year from proposal data.
     *
     * @return array
     */
    public function yearOptions(): array
    {
        return convertToSelectOptions(
            Proposal::select(DB::raw('YEAR(created_at) as year'))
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

    /**
     * Get current value of `year` that is used for filtering.
     *
     * @return int|null
     */
    public function getYearFilter(): ?int
    {
        return $this->isDateFilterPresent ? $this->dateFilterService->getYear() : null;
    }

    /**
     * Get current value of `sub-period` that is used for filtering.
     *
     * @return string|null
     */
    public function getSubPeriodFilter(): ?string
    {
        return $this->isDateFilterPresent ? $this->dateFilterService->getSubPeriod() : null;
    }
}
