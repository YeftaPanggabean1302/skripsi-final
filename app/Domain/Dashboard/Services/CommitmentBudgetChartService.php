<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;
use App\Domain\Transaction\Models\Spm;
use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalType;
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

        $commitmentTjslSum = DistributionMemo::where('status', ProposalStatus::DONE)
            ->whereBetween('updated_at', [$startDate, $endDate])
            ->sum('commitment');
        
        $commitmentSmiShareSum = Proposal::whereBetween('updated_at', [$startDate, $endDate])
            ->where([
                ['phase', ProposalPhaseType::DONE],
                ['type', ProposalType::SMI_SHARE]])
            ->sum('approved_budget');
        
        $commitmentSum = $commitmentTjslSum + $commitmentSmiShareSum;
        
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
        $realizationBudget = Spm::whereBetween('created_at', [$startDate, $endDate])
            ->where('status', ProposalStatus::DONE)
            ->sum('payment_amount');

        try {
            $used = (round($realizationBudget) / round($commitmentSum)) * 100;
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

        $approvedTjslProposal = ProposalDistributionMemo::whereBetween('updated_at', [$startDate, $endDate])
            ->whereHas('distributionMemo', function ($query) use ($startDate, $endDate) {
                $query->where('status', ProposalStatus::DONE)
                    ->whereBetween('updated_at', [$startDate, $endDate]);
            })
            ->select('proposal_id as id', 'budget_realization as budget')
            ->get();

        $approvedSmiShareProposal = Proposal::whereBetween('updated_at', [$startDate, $endDate])
            ->where([
                ['phase', ProposalPhaseType::DONE],
                ['type', ProposalType::SMI_SHARE]])
            ->select('id', 'approved_budget as budget')
            ->get();
        
        if ($approvedTjslProposal == null && $approvedSmiShareProposal == null) {
            foreach ($selectedYearSectorNames as $key => $value) {
                $data[$key] = 0;
            }
            return $data;
        }

        $mergedProposals = collect($approvedTjslProposal)->merge($approvedSmiShareProposal);

        foreach ($mergedProposals as $item) {
            
            $proposal = Proposal::where('id', $item->id)
                ->with('sector')
                ->first();

            if ($proposal->sector == null) {
                continue;
            }

            if (!array_key_exists($proposal->sector->name, $data)) {
                $data[$proposal->sector->name] = round($item->budget);
                continue;
            }
            $data[$proposal->sector->name] += round($item->budget);
        }

        $data = array_merge($selectedYearSectorNames, $data);
        foreach ($data as $key => $value) {
            if (is_int($value)) {
                $data[$key] = 0;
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

        if ($selectedYearSectorNames == null) {
            foreach ($selectedYearSectorNames as $key => $value) {
                $data[$key] = 0;
            }
            return $data;
        }

        $approvedProposal = Spm::whereBetween('updated_at', [$startDate, $endDate])
            ->where('status', ProposalStatus::DONE)
            ->select('proposal_id', 'payment_amount')
            ->get();

        if ($approvedProposal == null) {
            return $data;
        }

        foreach ($approvedProposal as $item) {

            $proposal = Proposal::where('id', $item->proposal_id)
                ->with('sector')
                ->first();

            if ($proposal->sector == null) {
                continue;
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
                $data[$key] = 0;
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
