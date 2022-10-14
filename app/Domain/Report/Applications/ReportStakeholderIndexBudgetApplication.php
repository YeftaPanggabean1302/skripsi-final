<?php

namespace App\Domain\Report\Applications;

use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\Proposal;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ReportStakeholderIndexBudgetApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name'
    ];

    public function __construct(
        private Proposal $proposal,
        private DistributionMemo $distributionMemo,
    )
    {
    }

    /**
     * Menghitung semua data berdasarkan sector
     *
     * @param Paginator $data
     * @param DataTableRequest $request
     * @return array
     */
    public function statistic(Paginator $data, DataTableRequest $request): array 
    {
        $stakeholderData = [];

        foreach ($data->items as $proposal) {

            $proposal = is_array($proposal) ? $proposal : $proposal->toArray();
            $tahap = 1;

            foreach ($proposal['proposal_memo'] as $memo) {
                if ($tahap <= 3) {
                    if ($request->phase && $request->phase > 0 && $request->phase <= 3) {
                        if ($request->phase == $tahap) {
                            $proposal['budget'] = (int)$memo['distribution_memo']['commitment'] ?? 0;
                            $proposal['phase'] = $tahap;

                            unset($proposal['proposal_memo']);
                            array_push($stakeholderData, $proposal);
                        }
                    } else {
                        $proposal['budget'] = (int)$memo['distribution_memo']['commitment'] ?? 0;
                        $proposal['phase'] = $tahap;
                        
                        unset($proposal['proposal_memo']);
                        array_push($stakeholderData, $proposal);
                    }
                }
                $tahap++;
            }

            if (count($proposal['proposal_memo']) == 0) {
                $proposal['budget'] = 0;
                $proposal['phase'] = 0;

                unset($proposal['proposal_memo']);
                array_push($stakeholderData, $proposal);
            }
        }
        
        return $stakeholderData;
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'asc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'stakeholder_name');

        $queryData = $this->proposal
            ->select([
                'proposals.id as id',
                'proposals.title',
                'proposals.proposed_budget',
                'proposals.phase as proposal_status',
                'proposals.is_rejected',
                'stakeholders.name as stakeholder_name',
                'stakeholders.proposer as stakeholder_proposer',
                'stakeholders.department as stakeholder_department',
            ])
            ->leftJoin('stakeholders', 'proposals.stakeholder_id', '=', 'stakeholders.id')
            ->with('proposalMemo.distributionMemo')
            ->when($request->year, function ($query, $year) {
                return $query->whereHas('proposals.proposalMemo.distributionMemo', function ($query) use ($year) {
                    return $query->where('year', $year);
                });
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
     * Fungsi ini untuk mengirim data tahap berdasarkan data yang tersedia
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function phaseOptions(): array
    {
        return convertToSelectOptions(
            range(1, 3)
        );
    }
}
