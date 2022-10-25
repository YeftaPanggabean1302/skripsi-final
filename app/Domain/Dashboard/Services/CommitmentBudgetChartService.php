<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;
use App\Domain\Transaction\Models\Spm;
use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use DivisionByZeroError;

class CommitmentBudgetChartService
{
    /**
     * This function is used to get the data for the commitment chart
     *
     * @param float $commitmentSum
     * @param Carbon $startDate, $endDate
     * @return array
     */

    public function getChartData(Carbon $startDate, Carbon $endDate): array
    {
        $data = [];

        $commitmentSum = DistributionMemo::where('status', ProposalStatus::DONE)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->sum('commitment');

        $allocatedSectorBudgetSum = Sector::where('year', $startDate->year)
            ->sum('budget_amount');

        $data = [
            'pie_chart_1' => $this->getPieChartOne($commitmentSum, $allocatedSectorBudgetSum),
            'graphic_chart_1' => $this->getGraphicChartOne($allocatedSectorBudgetSum, $startDate, $endDate),
            'pie_chart_2' => $this->getPieChartTwo($commitmentSum, $startDate, $endDate),
            'graphic_chart_2' => $this->getGraphicChartTwo($commitmentSum, $startDate, $endDate)

        ];

        return $data;
    }

    /**
     * This function is used to get the data for the first pie chart
     * Approved Commitment on selected year : Allocated Sector Budget Amount on selected year
     *
     * @param float $commitmentSum, $allocatedSectorBudgetSum
     * @return array
     */

    public function getPieChartOne(float $commitmentSum, float $allocatedSectorBudgetSum): array
    {
        try {
            $used = (round($commitmentSum) / $allocatedSectorBudgetSum) * 100;
            $unused = 100 - $used;
        } catch (DivisionByZeroError $e) {
            $used = 0;
            $unused = 100;
        }

        return [
            'used' => number_format((float)$used, 1, '.', ''),
            'unused' => number_format((float)$unused, 1, '.', '')
        ];
    }

    /**
     * This function is used to get the data for the second pie chart
     * Approved Commitment on selected year : Proposal allocated budget with status Done SPM
     *
     * @param float $commitmentSum
     * @param Carbon $startDate, $endDate
     * @return array
     */

    public function getPieChartTwo(float $commitmentSum, Carbon $startDate, Carbon $endDate): array
    {
        $selectedYearProposalId = ProposalDistributionMemo::where('is_assigned_to_fpkk', true)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->pluck('proposal_id')
            ->unique('proposal_id')
            ->toArray();

        $proposalAllocatedBudgetSum = Spm::whereIn('proposal_id', $selectedYearProposalId)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->where('status', ProposalStatus::DONE)
            ->sum('payment_amount');

        try {
            $used = (round($proposalAllocatedBudgetSum) / round($commitmentSum)) * 100;
            $unused = 100 - $used;
        } catch (DivisionByZeroError $e) {
            $used = 0;
            $unused = 100;
        }

        return [
            'used' => number_format((float)$used, 1, '.', ''),
            'unused' => number_format((float)$unused, 1, '.', '')
        ];
    }

    /**
     * This function is used to get the data for the first graphic chart
     * Approved Commitment on selected year : Proposal budget total per sector
     *
     * @param float $allocatedSectorBudgetSum
     * @param Carbon $startDate, $endDate
     * @return array
     */

    public function getGraphicChartOne(float $allocatedSectorBudgetSum, Carbon $startDate, Carbon $endDate): array
    {
        $data = [];

        $selectedYearSectorNames = Sector::where('year', $startDate->year)
            ->pluck('id', 'name')
            ->toArray();

        $approvedProposal = ProposalDistributionMemo::whereBetween('updated_at', [$startDate, $endDate])
            ->whereHas('distributionMemo', function ($query) use ($startDate, $endDate) {
                $query->where('status', ProposalStatus::DONE)
                    ->whereBetween('updated_at', [$startDate, $endDate]);
            })
            ->select('proposal_id', 'budget_realization')
            ->get();

        if ($approvedProposal == null) {
            foreach ($selectedYearSectorNames as $key => $value) {
                $data[$key] = 0;
            }
            return $data;
        }

        foreach ($approvedProposal as $item) {

            $proposal = Proposal::where('id', $item->proposal_id)
                ->with('sector')
                ->has('sector')
                ->first();

            if (!$proposal) {
                break;
            }

            if (!array_key_exists($proposal->sector->name, $data)) {
                $data[$proposal->sector->name] = round($item->budget_realization);
                continue;
            }
            $data[$proposal->sector->name] += round($item->budget_realization);
        }

        $data = array_merge($selectedYearSectorNames, $data);
        foreach ($data as $key => $value) {
            if (is_int($value)) {
                $data[$key] = '0%';
                continue;
            }

            try {
                $percentage = ($value / $allocatedSectorBudgetSum) * 100;
            } catch (DivisionByZeroError) {
                $percentage = 0;
            }

            $data[$key] =  number_format((float)$percentage, 1, '.', '');
        }

        return collect($data)->sortByDesc(function ($value, $key) {
            return $value;
        })->toArray();
    }

    /**
     * This function is used to get the data for the first graphic chart
     * Approved Commitment on selected year : Proposal budget total per sector
     *
     * @param Carbon $startDate, $endDate
     * @return array
     */

    public function getGraphicChartTwo(float $commitmentSum, Carbon $startDate, Carbon $endDate): array
    {
        $data = [];

        $selectedYearSectorNames = Sector::where('year', $startDate->year)
            ->pluck('id', 'name')
            ->toArray();

        $selectedYearProposalId = ProposalDistributionMemo::where('is_assigned_to_fpkk', true)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->pluck('proposal_id')
            ->unique('proposal_id')
            ->toArray();

        if ($selectedYearProposalId == null) {
            foreach ($selectedYearSectorNames as $key => $value) {
                $data[$key] = 0;
            }
            return $data;
        }

        $approvedProposal = Spm::whereIn('proposal_id', $selectedYearProposalId)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->where('status', ProposalStatus::DONE)
            ->select('proposal_id', 'payment_amount')
            ->get();

        if ($approvedProposal == null) {
            return $data;
        }

        foreach ($approvedProposal as $item) {

            $proposal = Proposal::where('id', $item->proposal_id)
                ->with('sector')
                ->has('sector')
                ->first();

            if (!$proposal) {
                break;
            }

            $paymentAmount = round($item->payment_amount);
            if (!array_key_exists($proposal->sector->name, $data)) {
                $data[$proposal->sector->name] = $paymentAmount;
                continue;
            }
            $data[$proposal->sector->name] += $paymentAmount;
        }

        $data = array_merge($selectedYearSectorNames, $data);
        foreach ($data as $key => $value) {
            if (is_int($value)) {
                $data[$key] = '0%';
                continue;
            }

            try {
                $percentage = ($value / $commitmentSum) * 100;
            } catch (DivisionByZeroError) {
                $percentage = 0;
            }

            $data[$key] =  number_format((float)$percentage, 1, '.', '');
        }

        return collect($data)->sortByDesc(function ($value, $key) {
            return $value;
        })->toArray();
    }
}
