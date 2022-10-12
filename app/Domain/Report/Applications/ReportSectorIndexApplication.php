<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ReportSectorIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
    ];
    
    const STATUS_SECTOR = [
        'FSA' => 0, 
        'SURVEY' => 0,
        'ASSESSMENT' => 0,
        'MEMO' => 0,
        'FPKK' => 0,
        'PKS' => 0,
        'BAST' => 0,
        'SPM' => 0
    ];

    public function __construct(
        private Sector $sector,
        private DistributionMemo $distributionMemo,
    )
    {
    }

    /**
     * Menghitung semua data berdasarkan sector
     *
     * @param array $data
     * @return array
     */
    public function statistic(array $data): array 
    {
        $sectorData = [];

        foreach ($data as &$sector) {
            $sector = array_merge($sector, self::STATUS_SECTOR);
            foreach ($sector['proposals'] as $proposal) {
                if ($proposal['phase'] != 'DONE')
                    $sector[$proposal['phase']]++;

                $sector['MEMO'] += count($proposal['proposal_memo']);

                $sector['FPKK'] += $proposal['fpkk'] ? 1 : 0;

                $sector['PKS'] += count($proposal['pks']);

                $sector['BAST'] += $proposal['bast'] ? count($proposal['bast']) : 0;
            
                $sector['SPM'] += $proposal['spm'] ? 1 : 0;
            }

            unset($sector['proposals'], $sector['description'], $sector['budget_amount'], $sector['year']);
            array_push($sectorData, $sector);
        }
        
        return $sectorData;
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
            ->with('proposals.fpkk', 'proposals.pks', 'proposals.proposalMemo', 'proposals.bast', 'proposals.spm', 'proposals.proposalMemo.distributionMemo')
            ->select(['id', 'name', 'description', 'year', 'budget_amount'])
            ->when($request->search, function($query, $search) {
                return $query
                    ->where('sectors.name', 'like', "%{$search}%");
            })
            ->when($request->year, function ($query, $year) {
                return $query->whereHas('proposals', function ($query) use ($year) {
                    $query->whereHas('proposalMemo', function ($query) use ($year) {
                        $query->whereHas('distributionMemo', function ($query) use ($year) {
                            return $query->where('year', $year);
                        });
                    });
                });
            })
            ->when($request->year && $request->batch, function ($query) use ($request, $batch) {
                return $query->whereHas('proposals', function ($query) use ($request, $batch) {
                    $query->whereHas('proposalMemo', function ($query) use ($request, $batch) {
                        $query->whereHas('distributionMemo', function ($query) use ($request, $batch) {
                            $query->when($request->batch, function ($query) use ($batch) {
                                if ($batch == 1) 
                                    return $query->whereMonth('created_at', '>=', '1')->whereMonth('created_at', '<=', '3');
                                else if ($batch == 2)
                                    return $query->whereMonth('created_at', '>=', '4')->whereMonth('created_at', '<=', '6');
                                else if ($batch == 3)
                                    return $query->whereMonth('created_at', '>=', '7')->whereMonth('created_at', '<=', '9');
                                else if ($batch == 4)
                                    return $query->whereMonth('created_at', '>=', '10')->whereMonth('created_at', '<=', '12');
                                else 
                                    return $query->whereMonth('created_at', '=', '13');
                            });
                        });
                    });
                });
            })
            ->when($request->year && $request->batch && $request->sub_batch, function ($query) use ($request, $subBatch) {
                return $query->whereHas('proposals', function ($query) use ($request, $subBatch) {
                    $query->whereHas('proposalMemo', function ($query) use ($request, $subBatch) {
                        $query->whereHas('distributionMemo', function ($query) use ($request, $subBatch) {
                            $query->when($request->sub_batch, function ($query) use ($subBatch) {
                                return $query->whereMonth('created_at', '=', $subBatch * 3 + 1);
                            });
                        });
                    });
                });
            })
            ->orderBy($sort, $order)
            ->get()
            ->toArray();


        return Paginator::paginateArray($this->statistic($queryData), $request->page, $request->per_page);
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
            $this->distributionMemo
                ->has('proposalMemo')
                ->with('proposalMemo')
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
     * Fungsi ini untuk mengirim data triwulan
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function periodeOptions(): array
    {
        return convertToSelectOptions(
            range(1, 4)
        );
    }

    /**
     * Fungsi ini untuk mengirim data triwulan
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function subPeriodeOptions(): array
    {
        return convertToSelectOptions(
            range(1, 3)
        );
    }
}
