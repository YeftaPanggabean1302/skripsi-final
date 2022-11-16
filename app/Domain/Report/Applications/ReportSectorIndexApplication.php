<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ReportSectorIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
    ];

    public function __construct(
        private Sector $sector,
        private DistributionMemo $distributionMemo,
    )
    {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $batch = getValueOrDefault($request->batch, [], 0);
        $subBatch = getValueOrDefault($request->sub_batch, [], 0);
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->sector
            ->has('proposals')
            ->with([
                'proposals' => function ($query) {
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
                'proposals as assessment_count' => function ($query) {
                    $query->where('phase', ProposalPhaseType::ASSESSMENT)->where('is_rejected', false);
                },
                'proposals as fsa_count' => function ($query) {
                    $query->where('phase', ProposalPhaseType::FSA)->where('is_rejected', false);
                },
                'proposals as survey_count' => function ($query) {
                    $query->where('phase', ProposalPhaseType::SURVEY)->where('is_rejected', false);
                },
                'proposals as rejected' => function ($query) {
                    $query->where('is_rejected', true);
                }
            ])
            ->when($request->search, function($query, $search) {
                return $query
                    ->where('sectors.name', 'like', "%{$search}%");
            })
            ->when($request->year, function ($query, $year) {
                return $query->where('year', $year);
            })
            ->when($request->year && $request->batch && $request->sub_batch, function ($query) use ($batch, $subBatch) {
                if (strtolower($batch) == 'semester') {
                    if ($subBatch == "Q1")
                        return $query->whereMonth('created_at', '>=', '1')->whereMonth('created_at', '<=', '6');
                    else if ($subBatch == "Q2")
                        return $query->whereMonth('created_at', '>=', '7')->whereMonth('created_at', '<=', '12');
                    else 
                        return $query->whereMonth('created_at', '=', '13');
                } else if (strtolower($batch) == 'triwulan') {
                    if ($subBatch == "Q1") 
                        return $query->whereMonth('created_at', '>=', '1')->whereMonth('created_at', '<=', '3');
                    else if ($subBatch == "Q2")
                        return $query->whereMonth('created_at', '>=', '4')->whereMonth('created_at', '<=', '6');
                    else if ($subBatch == "Q3")
                        return $query->whereMonth('created_at', '>=', '7')->whereMonth('created_at', '<=', '9');
                    else if ($subBatch == "Q4")
                        return $query->whereMonth('created_at', '>=', '10')->whereMonth('created_at', '<=', '12');
                    else 
                        return $query->whereMonth('created_at', '=', '13');
                }
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Fungsi ini untuk mengirim data tahun berdasarkan data yang tersedia
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function yearOptions(): array
    {
        return convertToSelectOptions(
            $this->sector
                ->has('proposals')
                ->distinct()
                ->select('year')
                ->get()
                ->pluck('year')
                ->sort()
                ->values()
                ->toArray()
        );
    }

    /**
     * Fungsi ini untuk mengirim data triwulan / semester
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function periodeOptions(): array
    {
        return convertToSelectOptions(
            [
                'Triwulan',
                'Semester',
            ]
        );
    }

    /**
     * Fungsi ini untuk mengirim data range triwulan
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function subPeriodeTriwulanOptions(): array
    {
        return convertToSelectOptions(
            [
                'Q1',
                'Q2',
                'Q3',
                'Q4',
            ]
        );
    }

    /**
     * Fungsi ini untuk mengirim data range triwulan
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function subPeriodeSemesterOptions(): array
    {
        return convertToSelectOptions(
            [
                'Q1',
                'Q2',
            ]
        );
    }
}
