<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;
use App\Domain\Transaction\Models\Spm;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\MasterData\Models\Stakeholder;
use App\Domain\Proposal\Enums\ProposalStatus;

class PaidProposalByStakeholderChartService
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

        $stakeholderNames = Stakeholder::where('is_active', 1)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->pluck('is_active', 'institution')
            ->toArray();

        $spmDoneProposalIds = Spm::where('status', ProposalStatus::DONE)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->pluck('proposal_id')
            ->toArray();

        if ($spmDoneProposalIds == null) {
            foreach ($stakeholderNames as $key => $value) {
                $data[$key] = 0;
            }

            return $data;
        }

        foreach ($spmDoneProposalIds as $item) {
            if ($proposal = Proposal::with('stakeholder')->has('stakeholder')->find($item)) {
                if (!array_key_exists($proposal->stakeholder->institution, $data)) {
                    $data[$proposal->stakeholder->institution] = 0;
                }

                $data[$proposal->stakeholder->institution] += 1;
            }
        }

        $data = array_merge($stakeholderNames, $data);
        foreach ($data as $key => $value) {
            if (is_bool($value)) {
                $data[$key] = 0;
                continue;
            }
            $percentage = ($value / count($spmDoneProposalIds)) * 100;
            $data[$key] =  number_format((float)$percentage, 1, '.', '');
        }

        return collect($data)->sortByDesc(function ($value, $key) {
            return $value;
        })->toArray();
    }
}
