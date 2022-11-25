<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;
use App\Domain\Transaction\Models\Spm;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalStatus;

class PaidProposalByRegionChartService
{

    const JABODETABEK = 'Jabodetabek';
    const SUMATERA = 'Sumatera';
    const JAVA = 'Jawa';
    const CENTRAL_AND_EAST_INDONESIA = 'Indonesia Tengah dan Timur';

    /**
     * This function is used to get the data for the paid proposal by region chart
     * 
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
            return [
                self::JABODETABEK => 0, 
                self::SUMATERA => 0, 
                self::JAVA => 0, 
                self::CENTRAL_AND_EAST_INDONESIA => 0
            ];
        }

        $paymentAmountSum = round(array_sum($paidProposalIds));

        foreach ($paidProposalIds as $key => $value) {
            $proposal = Proposal::with('location')->find($key);

            if (array_key_exists($proposal->location->region, $data)) {
                $data[$proposal->location->region] += $value;
            }
             
            $data[$proposal->location->region] = $value;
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
