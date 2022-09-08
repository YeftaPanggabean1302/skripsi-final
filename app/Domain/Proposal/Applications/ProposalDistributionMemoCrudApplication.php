<?php

namespace App\Domain\Proposal\Applications;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Query\Builder;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Services\ProposalService;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use App\Domain\Proposal\Services\ProposalDistributionMemoService;

class ProposalDistributionMemoCrudApplication
{
    public function __construct(
        private ProposalDistributionMemoService $proposalMemoService,
        private ProposalService $proposalService
    )
    {
    }

    /**
     * Create new data from request and update the selected proposal
     *
     * @param array $attributeValues
     * @return void
     */
    public function create(array $proposalArray, int $id): void
    {     
        //TODO: Uncomment when Assessment feature is finished
        // $lumpsumProposalIds = Proposal::select('id')->where('assessment', 
        // function (Builder $query) {
        //     return $query->where('handover_type', 'Lumpsum');
        // })->get()->toArray();
            
        $chunk = collect($proposalArray)->chunk(30);
        foreach($chunk as $chunks) {
            $chunks->each(function ($item) use ($id) {
            // TODO: Uncomment when Assessment feature is finished
            // if(in_array($proposalArray[$i]['id_proposal'], $lumpsumProposalIds)){
            //     Proposal::where('id', $proposalArray[$i]['id_proposal'])->update([
            //         'is_assigned_to_memo' => true,
            //     ]);
            // }
                $this->proposalMemoService->createMultiProposal([
                    'distribution_memo_id' => $id,
                    'proposal_id' => $item['id_proposal'],
                    'budget_realization' => $item['total']
                ]);
            });
        }
    }

    /**
     * Update data from request and delete unused data
     * Tahap 1 : Menghapus data proposal_distribution_memo yang proposal_id nya tidak ada pada request
     * Tahap 2 : Menambahkan data dari request yang tidak terdapat pada table proposal_distribution_memo
     * @param array $proposalArray
     * @param int $id
     * @return void
     */
    public function update(array $proposalArray, int $id): void
    {
        $proposalMemoIds = ProposalDistributionMemo::select('proposal_id')->where('distribution_memo_id', $id)->toArray();
        //TODO: Uncomment when Assessment feature is finished
        // $lumpsumProposalIds = Proposal::select('id')->where('assessment', function (Builder $query) {
        //     return $query->where('handover_type', 'Lumpsum');
        // })->get()->toArray();  

        for($i = 0; $i < (count($proposalMemoIds)); $i++) {
            if(!in_array($proposalMemoIds[$i], $proposalArray)) {
                // TODO: Uncomment when Assessment feature is finished
                // if(in_array($proposalMemoIds[$i], $lumpsumProposalIds)) {
                //     Proposal::where('id', $proposalMemoIds[$i])->update([
                //         'is_assigned_to_memo' => false,
                //     ]);
                // }
                $this->proposalMemoService->forceDelete($proposalMemoIds[$i]);
            }
        };
        
        for($i = 0; $i < (count($proposalArray)); $i++){
            if(!in_array($proposalArray[$i]['id_proposal'], $proposalMemoIds)){
                // TODO: Uncomment when Assessment feature is finished
                // if(in_array($proposalArray[$i]['id_proposal'], $lumpsumProposalIds)) {
                //     Proposal::where('id', $proposalArray[$i]['id_proposal'])->update([
                //         'is_assigned_to_memo' => true,
                //     ]);
                // }
                $this->proposalMemoService->createMultiProposal([
                    'distribution_memo_id' => $id,
                    'proposal_id' => $proposalArray[$i]['id_proposal'],
                    'budget_realization' => $proposalArray[$i]['total']
                ]);
            }
        };
    }

    // TODO: Uncomment when Assessment feature is finished
    // /** 
    //  * if proposal is termin = Total Budget * Termin Precentage
    //  * else = return default approved budget
    //  * 
    //  * @param float $totalBudget 
    //  * @param int $id
    //  * @param string $handoverType
    //  * @param string $stagePercentage
    //  * @return float
    //  */
    // public function calculateRealizationBudget(float $totalBudget, int $id, string $handoverType, string $stagePercentage): float
    // {
    //     if($handoverType != 'Lumpsum') {
    //         $proposalCount = ProposalDistributionMemo::where('proposal_id', $id)->count();
    //         $terminPercentages = explode(",", $stagePercentage);

    //         if($proposalCount > 0) {
    //             if(count($terminPercentages) == $proposalCount) {
    //                 Proposal::where('id', $id)->update([
    //                     'is_assigned_to_memo' => true,
    //                 ]);
    //                 return $totalBudget;
    //             }
    //             return $totalBudget * ($terminPercentages[$proposalCount] / 100);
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
