<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;
use App\Domain\Transaction\Models\Spm;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalStatus;

class PaidProposalByProvinceChartService
{
    /**
     * This function is used to get the data for the paid stakeholder proposal chart
     * 
     * @param float $commitmentSum
     * @param Carbon $startDate, $endDate
     * @return array
     */

    public function getChartData(Carbon $startDate, Carbon $endDate): array
    {
        $data = [];

        $paidProposalIds = Spm::where('status', ProposalStatus::DONE)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->pluck('payment_amount', 'proposal_id')
            ->toArray();

        if ($paidProposalIds == null) {
            return $data;
        }

        $paymentAmountSum = round(array_sum($paidProposalIds));

        foreach ($paidProposalIds as $key => $value) {
            $proposal = Proposal::with('location')->find($key);

            if (array_key_exists($proposal->location->province, $data)) {
                $data[$proposal->location->provinces] += $value;
            }
             
            $data[$proposal->location->province] = $value;
        }    

        foreach ($data as $key => $value) {
            $percentage = ($value / $paymentAmountSum) * 100;
            $data[$key] =  number_format((float)$percentage, 1, '.', '');
        }
        
        return collect($data)->sortByDesc(function ($value, $key) {
            return $value;
        })->toArray();
    }
}
