<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;
use App\Domain\Transaction\Models\Spm;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalStatus;

class PaidProposalByRegionChartService
{
    /**
     * This function is used to get the data for the paid proposal by region chart
     *
     * @param Carbon $startDate, $endDate
     * @return array
     */
    public function getChartData(Carbon $startDate, Carbon $endDate): array
    {
        $data = [
            'Jabodetabek' => 0,
            'Sumatera' => 0,
            'Jawa' => 0,
            'Indonesia Tengah dan Timur' => 0,
        ];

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
            $data[$proposal->location->region] += $value;
        }

        foreach ($data as $key => $value) {
            $percentage = ($value / $paymentAmountSum) * 100;
            $data[$key] =  number_format((float)$percentage, 1, '.', '');
        }

        return collect($data)->sortByDesc(function ($value, $key) {
            return $value;
        })->toArray();
    }

    /**
     * This function is used to get the data for the paid proposal by region table
     *
     * @param Carbon $startDate, $endDate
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

        $paidProposalIds = Spm::where('status', ProposalStatus::DONE)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->pluck('payment_amount', 'proposal_id')
            ->toArray();

        if (count($paidProposalIds) > 0) {
            return ['data' => $results];
        }

        $paymentAmountSum = round(array_sum($paidProposalIds));

        foreach ($paidProposalIds as $key => $value) {
            $proposal = Proposal::with('location')->find($key);
            foreach ($results as $item) {
                if ($item['region'] == $proposal->location->region) {
                    $item['commitment'] += $value;
                }
            }
        }

        foreach ($results as $key) {
            if ($key['commitment'] > 0) {
                $percentage = ($key['commitment'] / $paymentAmountSum) * 100;
                $key['percentage'] =  number_format((float)$percentage, 1, '.', '');
            }
        }

        return ['data' => $results];
    }
}
