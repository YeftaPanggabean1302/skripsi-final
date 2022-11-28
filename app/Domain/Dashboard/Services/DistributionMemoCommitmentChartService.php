<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use DivisionByZeroError;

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

        if ($doneCommitmentData == null) {
            return $data;
        }

        $commitmentSum = $doneCommitmentData->sum('budget');

        foreach ($doneCommitmentData as $item) {
            $proposal = Proposal::with('location')->find($item->id);
            $data[$proposal->location->region] += (float)$item->budget;
        }

        foreach ($data as $key => $value) {
            try {
                $percentage = ($value / $commitmentSum) * 100;
            } catch (DivisionByZeroError) {
                $percentage = 0;    
            }
            
            $data[$key] =  number_format((float)$percentage, 1, '.', '');
        }

        return $data;
    }
}
