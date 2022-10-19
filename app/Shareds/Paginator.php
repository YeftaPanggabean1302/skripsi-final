<?php

namespace App\Shareds;

use App\Http\Requests\DataTableRequest;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class Paginator
{
    public array $items;
    public PaginatedMeta $meta;

    public function __construct($items, $meta)
    {
        $this->items = $items;
        $this->meta = $meta;
    }

    /**
     * Build pagination response meta
     *
     * @param LengthAwarePaginator $paginator
     * @return static
     */
    public static function fromPaginator(LengthAwarePaginator $paginator): self
    {
        return new self(
            $paginator->items(),
            new PaginatedMeta(
                $paginator->currentPage(),
                $paginator->perPage(),
                $paginator->total(),
                $paginator->lastPage()
            ),
        );
    }

    /**
     * Set config pagination data
     *
     * @param $query
     * @param int|null $page
     * @param int|null $perPage
     * @return Paginator
     */
    public static function paginate($query, ?int $page = 1, ?int $perPage = 10): Paginator
    {
        $perPage = $perPage ?? 10;
        $data = $query->paginate($perPage, ['*'], 'page', $page);

        return self::fromPaginator($data);
    }

    /**
     * Set config pagination data Recap Report
     *
     * @param $query
     * @param int|null $page
     * @param int|null $perPage
     * @return Paginator
     */
    public static function paginateRecapReport($query, ?int $page = 1, ?int $perPage = 10): Paginator
    {
        $perPage = $perPage ?? 10;
        $data = $query->paginate($perPage, ['*'], 'page', $page);

        $total = [
            'allocation' => 0,
            'commitment' => 0,
            'realization' => 0,
        ];
        foreach ($data->items() as $sector) {
            foreach ($sector->proposals as $proposal) {
                $total['allocation'] += $proposal->proposed_budget ?? 0; 

                foreach ($proposal->proposalMemo as $propMemo) {
                    $total['realization'] += $propMemo->budget_realization ?? 0;
                    
                    $total['commitment'] += (int)$propMemo->distributionMemo?->commitment ?? 0;
                }
            }
        }

        foreach ($data->items() as $sector) {
            $sector->total = (object) $total;
        }

        return self::fromPaginator($data);
    }

    /**
     * Set config pagination data Budget Report
     *
     * @param $query
     * @param DataTableRequest $request
     * @param int|null $page
     * @param int|null $perPage
     * @return Paginator
     */
    public static function paginateBudgetReport($query, ?int $page = 1, ?int $perPage = 10): Paginator
    {
        $perPage = $perPage ?? 10;
        $data = $query->paginate($perPage, ['*'], 'page', $page);

        $STATUS_SECTOR_BUDGET = [
            'batch_1' => [
                'commitment' => 0,
                'realization' => 0,
            ],
            'batch_2' => [
                'commitment' => 0,
                'realization' => 0,
            ],
            'batch_3' => [
                'commitment' => 0,
                'realization' => 0,
            ]
        ];

        foreach ($data->items() as &$sector) {
            $sectorPhase = $STATUS_SECTOR_BUDGET;

            foreach ($sector->proposals as $proposal) {
                $tahap = 1;
                foreach ($proposal->proposalMemo as $propMemo) {
                    if ($tahap <= 3) {
                        $sectorPhase["batch_{$tahap}"]['realization'] = (int)$propMemo->budget_realization ?? 0;

                        $sectorPhase["batch_{$tahap}"]['commitment'] = (int)$propMemo->distributionMemo?->commitment ?? 0 ?? 0;
                    }
                    $tahap++;
                }
            }

            $sector->sectorBudget = $sectorPhase;
        }

        return self::fromPaginator($data);
    }

    /**
     * Set config pagination data Budget Report
     *
     * @param $query
     * @param DataTableRequest $request
     * @param int|null $page
     * @param int|null $perPage
     * @return Paginator
     */
    public static function paginateStakeholderReport($query, DataTableRequest $request, ?int $page = 1, ?int $perPage = 10): Paginator
    {
        $perPage = $perPage ?? 10;
        $data = $query->paginate($perPage, ['*'], 'page', $page);

        foreach ($data->items() as $proposal) {
            $tahap = 1;

            foreach ($proposal->proposalMemo as $propMemo) {
                if ($tahap <= 3) {
                    if ($request->phase && $request->phase > 0 && $request->phase <= 3) {
                        if ($request->phase == $tahap) {
                            $proposal->budget = (int)$propMemo->distributionMemo?->commitment ?? 0;
                            $proposal->phaseStatus = $tahap;
                        }
                    } else {
                        $proposal->budget = (int)$propMemo->distributionMemo?->commitment ?? 0;
                        
                        $proposal->phaseStatus = $tahap;
                    }
                }
                $tahap++;
            }

            if (count($proposal->proposalMemo) == 0) {
                $proposal->budget = 0;
                $proposal->phaseStatus = 0;
            }
        }

        return self::fromPaginator($data);
    }

    public static function paginateArray(array $query, ?int $page = 1, ?int $perPage = 10): Paginator|static
    {
        $perPage = $perPage ?? 10;
        $data = $query instanceof Collection ? $query : Collection::make($query);
        return self::fromPaginator(new LengthAwarePaginator($data, $data->count(), $perPage, $page));
    }
}
