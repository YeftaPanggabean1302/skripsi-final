<?php

namespace App\Domain\Dashboard\Services;

use App\Domain\MasterData\Models\Sector;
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

    /**
     * This function is used to get distribution memo commitment percentage by sector with table
     *
     * @param Carbon $startDate
     * @param Carbon $endDate
     * @return array
     */
    public function getBarChartData(Carbon $startDate, Carbon $endDate, string $year)
    {
        // get all sectors
        $sectors = Sector::select('id', 'name')->where('year', $year)->where('is_active', true)->get();
        // get all distribution memo with status done
        $proposalDistributionMemos = ProposalDistributionMemo::with([
            'proposal',
            'proposal.sector'
        ])
        ->whereHas('distributionMemo', function ($query) use ($startDate, $endDate) {
            $query->where('status', ProposalStatus::DONE)
                ->whereBetween('created_at', [$startDate, $endDate]);
        })->whereBetween('created_at', [$startDate, $endDate])
        ->get();
        // get all sector budgets
        $sectorBudgets = Sector::select('id', 'budget_amount')->where('year', $year)->where('is_active', true)->get();

        // mapping commitment data
        $commitmentInitialDatas = [];
        foreach($sectors as $value) {
            // get all proposal distribution memo by sector id
            $sectorId = $value->id;
            $proposalDistributionMemoBySectorId = $proposalDistributionMemos ? $proposalDistributionMemos->filter(function($sub) use($sectorId) {
                return $sub->proposal->sector->id == $sectorId;
            }) : null;

            $tempMemo = [
                'label' => $value->name,
                'type' => 'Komitmen',
                'value' => 0
            ];
            // if get all proposal distribution memo by sector id available map budget realization to array temp 
            if(!empty($proposalDistributionMemoBySectorId)) {
                foreach($proposalDistributionMemoBySectorId as $proposalDistributionMemoBySector) {
                    $tempMemo['value'] += $proposalDistributionMemoBySector->budget_realization;
                }
            } 

            // push to commitment initial data array
            array_push($commitmentInitialDatas, $tempMemo);
        }
        
        // mapping anggaran data
        $sectorBudgetInitialDatas = [];
        foreach($sectors as $value) {
            // get all sector budget by sector id
            $sectorId = $value->id;
            $sectorBudgetBySectorId = $sectorBudgets ? $sectorBudgets->filter(function($sub) use($sectorId) {
                return $sub->id == $sectorId;
            }) : null;

            $tempSectorBudget = [
                'label' => $value->name,
                'type' => 'Anggaran',
                'value' => 0
            ];
            // if get all sector budget by sector id available map budget amount to array temp 
            if($sectorBudgetBySectorId) {
                foreach($sectorBudgetBySectorId as $sectorBudgetBySector) {
                    $tempSectorBudget['value'] += $sectorBudgetBySector->budget_amount;
                }
            } 

            // push to sector budget initial data data array
            array_push($sectorBudgetInitialDatas, $tempSectorBudget);
        }

        $resultData = array_merge($commitmentInitialDatas, $sectorBudgetInitialDatas);

        return $resultData;
    }
}
