<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;
use App\Domain\Transaction\Models\Spm;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\MasterData\Enums\ProvinceNameEnum;
use App\Domain\MasterData\Enums\ProvinceEnums\JavaProvincesEnum;
use App\Domain\MasterData\Enums\ProvinceEnums\SumateraProvincesEnum;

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
        $data = array_flip(ProvinceNameEnum::getValues());

        $paidProposalIds = Spm::where('status', ProposalStatus::DONE)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->pluck('payment_amount', 'proposal_id')
            ->toArray();

        if ($paidProposalIds == null) {
            foreach ($data as $item) {
                $data[$item] = 0 . '%';
            }
            return $data;
        }

        $paymentAmountSum = round(array_sum($paidProposalIds));

        foreach ($paidProposalIds as $key => $value) {
            $proposal = Proposal::with('location')->find($key);

            if (in_array($proposal->location->province, JavaProvincesEnum::getValues())) {
                if ($proposal->location->province == JavaProvincesEnum::DKI_JAKARTA) {
                    $data[ProvinceNameEnum::JAKARTA] += $value;
                    continue;
                }
                $data[ProvinceNameEnum::JAVA] += $value;
                continue;

            } elseif (in_array($proposal->location->province, SumateraProvincesEnum::getValues())) {              
                $data[ProvinceNameEnum::SUMATERA] += $value;
                continue;
                
            } else {   
                $data[ProvinceNameEnum::OTHER] += $value;
            }
        }    

        foreach ($data as $key => $value) {
            $percentage = ($value / $paymentAmountSum) * 100;
            $data[$key] =  number_format((float)$percentage, 1, '.', '') . '%';
        }

        return collect($data)->sortByDesc(function ($value, $key) {
            return $value;
        })->toArray();
    }
}
