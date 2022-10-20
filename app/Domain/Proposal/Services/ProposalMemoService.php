<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Enums\HandoverType;

class ProposalMemoService
{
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
        if($handoverType != HandoverType::LUMPSUM && $stagePercentage != null) {
            $terminPercentages = explode(",", $stagePercentage);
            $proposalPaymentStage = Assessment::where('proposal_id', $id)->value('payment_stage');
            return $totalBudget * ($terminPercentages[$proposalPaymentStage - 1] / 100);
        };

        return $totalBudget;
    }
}
