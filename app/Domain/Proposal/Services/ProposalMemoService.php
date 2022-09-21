<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Proposal\Enums\DistributionMemoStatus;
use App\Domain\Proposal\Models\ProposalDistributionMemo;

class ProposalMemoService
{
     /**
     * Fungsi ini untuk menghitung selisih budget realisasi dan budget approved
     * 
     * @param int $proposal_id
     * @return int
     */
    public function countApproved(int $proposal_id): int
    {
        $approvedMemoArray = [];
        $distributionMemoIds = ProposalDistributionMemo::select('distribution_memo_id')->where('proposal_id', $proposal_id)->get()->toArray();

        for($i = 0; $i < count($distributionMemoIds); $i++) { 
            if($distributionMemoIds[$i] == DistributionMemoStatus::APPROVED) {
                $approvedMemoArray [] = $distributionMemoIds[$i];
            }
        }

        return count($approvedMemoArray);
    }

    /** 
     * if proposal is termin = Total Budget * Termin Precentage
     * else = return default approved budget
     * 
     * @param float $totalBudget 
     * @param string $handoverType
     * @param string $stagePercentage
     * @param int $id
     * @return float
     */
    public function calculateRealizationBudget(float $totalBudget, string $handoverType, string $stagePercentage = null, int $id): float
    {
        $approvedProposalMemo = $this->countApproved($id);

        if($handoverType != 'Lumpsum' && $stagePercentage != null) {
            $terminPercentages = explode(",", $stagePercentage);

            if($approvedProposalMemo > 0) {
                return $totalBudget * ($terminPercentages[$approvedProposalMemo] / 100);
            }

            return $totalBudget * ($terminPercentages[0] / 100);
        };

        return $totalBudget;
    }
}
