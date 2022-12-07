<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\ProposalDistributionMemo;

class DistributionMemoCommitmentChartService
{
    /**
     * This function is used to get distribution memo commitment percentage by sector
     *
     * @param Carbon $startDate, $endDate
     * @return array
     */

    public function getChartData(Carbon $startDate, Carbon $endDate)
    {
        $data = [
            'Jabodetabek' => 0,
            'Sumatera' => 0,
            'Jawa' => 0,
            'Indonesia Tengah dan Timur' => 0,
        ];

        $doneCommitmentData = ProposalDistributionMemo::select('proposal_id as id', 'budget_realization as budget')
            ->whereHas('distributionMemo', function ($query) use ($startDate, $endDate) {
                $query->where('status', ProposalStatus::DONE)
                    ->whereBetween('created_at', [$startDate, $endDate]);
            })->whereBetween('created_at', [$startDate, $endDate])->get();

        $commitmentSum = $doneCommitmentData->sum('budget');

        if ($commitmentSum == 0) {
            return $data;
        }

        foreach ($doneCommitmentData as $item) {
            $proposal = Proposal::with('location')->find($item->id);
            $data[$proposal->location->region] += (float)$item->budget;
        }

        foreach ($data as $key => $value) {
            $percentage = ($value / $commitmentSum) * 100;
            $data[$key] =  number_format((float)$percentage, 1, '.', '');
        }

        return $data;
    }

    /**
     * This function is used to get distribution memo commitment percentage by sector with table
     *
     * @param Carbon $startDate
     * @param Carbon $endDate
     * @return array
     */
    public function getTableData(Carbon $startDate, Carbon $endDate): array
    {
        $results = [];
        $regions = ['Jabodetabek', 'Sumatera', 'Jawa', 'Indonesia Tengah dan Timur'];

        foreach ($regions as $key) {
            $results[] = [
                'region' => $key,
                'commitment' => 0,
                'percentage' => 0,
            ];
        }

        $doneCommitmentData = ProposalDistributionMemo::select('proposal_id as id', 'budget_realization as budget')
                    ->whereHas('distributionMemo', function ($query) use ($startDate, $endDate) {
                        $query->where('status', ProposalStatus::DONE)
                            ->whereBetween('created_at', [$startDate, $endDate]);
                    })->whereBetween('created_at', [$startDate, $endDate])->get();
        $commitmentSum = $doneCommitmentData->sum('budget');
        if ($commitmentSum == 0) {
            return ['data' => $results];
        }

        foreach ($doneCommitmentData as $row) {
            $proposal = Proposal::with('location')->find($row->id);
            foreach ($results as $i => $item) {
                if ($item['region'] == $proposal->location->region) {
                    $results[$i]['commitment'] += (float)$row->budget;
                }
            }
        }

        foreach ($results as $i => $key) {
            if ($key['commitment'] > 0) {
                $percentage = ($key['commitment'] / $commitmentSum) * 100;
                $results[$i]['percentage'] =  number_format((float)$percentage, 1, '.', '');
            }
        }

        $results = collect($results)->sortByDesc('percentage')->values()->toArray();

        return ['data' => $results];
    }
}
