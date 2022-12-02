<?php

namespace App\Shareds;

use App\Domain\Proposal\Enums\ProposalStatus;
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
            $total['allocation'] += $sector->budget_amount ?? 0;
            foreach ($sector->proposals as $proposal) {

                foreach ($proposal->proposalMemo as $propMemo) {
                    if (strtolower($propMemo->distributionMemo?->status) == strtolower(ProposalStatus::DONE))
                        $total['commitment'] += (int) $propMemo->budget_realization ?? 0;
                }

                foreach ($proposal->spm as $spm) {
                    if (strtolower($spm['status']) == strtolower(ProposalStatus::DONE))
                        $total['realization'] += (int) $spm->payment_amount ?? 0;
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

        foreach ($data->items() as &$sector) {
            $sectorPhase = [];
            foreach ($sector->proposals as $proposal) {
                $total_spm = 0;

                foreach ($proposal->spm as $spm) {
                    if (strtolower($spm['status']) == strtolower(ProposalStatus::DONE))
                        $total_spm += $spm->payment_amount;
                }

                foreach ($proposal->proposalMemo as $propMemo) {
                    $found = false;
                    foreach ($sectorPhase as $s) {
                        if ($s->phase == $propMemo->distributionMemo?->batch) {
                            $found = true;
                            $s->commitment += $propMemo->budget_realization;
                            $s->realization += $total_spm;
                        }
                    }
                    if (!$found) {
                        array_push(
                            $sectorPhase,
                            (object) [
                                'phase' => $propMemo->distributionMemo?->batch,
                                'commitment' => $propMemo->budget_realization,
                                'realization' => $total_spm,
                            ]
                        );
                    }
                }
            }

            $sector->sectorBudget = $sectorPhase;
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
