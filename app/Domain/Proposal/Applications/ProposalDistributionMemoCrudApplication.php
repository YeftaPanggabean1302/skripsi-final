<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\ProposalDistributionMemo;
use App\Domain\Proposal\Services\ProposalDistributionMemoService;

class ProposalDistributionMemoCrudApplication
{
    public function __construct(
        private ProposalDistributionMemoService $proposalMemoService,
    )
    {
    }

    /**
     * Create new data from attributes
     *
     * @param array $attributeValues
     * @return void
     */
    public function create(array $proposalArray, int $id): void
    {
            for($i = 0; $i <= (count($proposalArray) - 1); $i++){
                $this->proposalMemoService->createMultiProposal([
                    'distribution_memo_id' => $id,
                    'proposal_id' => $proposalArray[$i]['id_proposal'],
                    'budget_realization' => $proposalArray[$i]['total']
                ]);
            };
    }

    /**
     * Create new data from attributes
     *
     * @param array $attributeValues
     * @return void
     */
    public function update(array $proposalArray, int $id): void
    {
        $proposalMemoIds = ProposalDistributionMemo::select('proposal_id')->where('distribution_memo_id', $id)->toArray();

            for($i = 0; $i <= (count($proposalArray) - 1); $i++){
                if(!in_array($proposalArray[$i]['id_proposal'], $proposalMemoIds)){
                    if(count($proposalMemoIds) > count($proposalArray)){
                        $this->proposalMemoService->forceDelete($proposalArray[$i]['id_proposal']);
                    }elseif(count($proposalMemoIds) < count($proposalArray)){
                        $this->proposalMemoService->createMultiProposal([
                            'distribution_memo_id' => $id,
                            'proposal_id' => $proposalArray[$i]['id_proposal'],
                            'budget_realization' => $proposalArray[$i]['total']
                        ]);
                    }
                }
            };
    }

    // /** TODO: Uncomment after assesment functionality is done
    //  * Function to calculate realization budget, based on proposals and their assesments
    //  *
    //  * if proposal is termin = Total Budget * Termin Precentage
    //  * else = return 
    //  * 
    //  * @param float $totalBudget 
    //  * @param int $id
    //  * @return float
    //  */
    // public function calculateRealizationBudget(float $totalBudget, int $id): float
    // {
    //     $assesment = Assesment::select('termin_percent')->where('proposal_id', $id)->where('is_lumsum', false)->first();

    //     if($assesment) {
    //         $proposalCount = ProposalDistributionMemo::where('proposal_id', $id)->count();
    //         $terminPercentages = explode(",", $assesment->termin_percent);

    //         if($proposalCount > 0) {
    //             return $totalBudget * ($terminPercentages[$proposalCount - 1] / 100);
    //         }

    //         return $totalBudget * ($terminPercentages[0] / 100);
    //     };

    //     return $totalBudget;
    // }

    /**
     * Delete data by id
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->proposalMemoService->delete($id);
    }

    /**
     * Delete all data based on distribution memo id
     *
     * @param int $id
     * @return void
     */
    public function deleteAll(int $id): void
    {
        ProposalDistributionMemo::where('distribution_memo_id', $id)->delete();
    }
}
