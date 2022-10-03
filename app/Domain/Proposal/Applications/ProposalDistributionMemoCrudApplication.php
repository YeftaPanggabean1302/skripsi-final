<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Enums\DistributionMemoStatus;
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
     * @param array $proposalArray
     * @param int $id
     * @param string $type = DistributionMemoStatus::NEED_APPROVAL
     * @return void
     */
    public function create(array $proposalArray, int $id, string $type = DistributionMemoStatus::NEED_APPROVAL): void
    {     
        $lumpsumProposalIds = $this->proposalMemoService->getLumpsumProposals();
        $chunk = collect($proposalArray)->chunk(30);

        if ($type == DistributionMemoStatus::NEED_APPROVAL)
            Proposal::where('id', $chunk)->update([
                'is_assigned_to_memo' => true,
            ]);
        
        foreach($chunk as $chunks) {
            $chunks->each(function ($item) use ($id, $lumpsumProposalIds, $type) {
                $this->proposalMemoService->createMultiProposal([
                    'distribution_memo_id' => $id,
                    'proposal_id' => $item['id_proposal'],
                    'budget_realization' => $item['total']
                ]);

                if($type != DistributionMemoStatus::NEED_APPROVAL) {
                    if(in_array($item['id_proposal'], $lumpsumProposalIds)){
                        Proposal::where('id', $item['id_proposal'])->update([
                            'is_assigned_to_memo' => true,
                        ]);
                    }
                    else {
                        $budgetDifference = $this->proposalMemoService->calculateBudgetDifference($item['id_proposal']);
                        if($budgetDifference == 0) {
                            Proposal::where('id', $item['id_proposal'])->update([
                                'is_assigned_to_memo' => true,
                            ]);
                        }
                    }
                }
            });
        }
    }

    /**
     * Update data from request and delete unused data
     * Tahap 1 : Menghapus data proposal_distribution_memo yang proposal_id nya tidak ada pada request
     * Tahap 2 : Menambahkan data dari request yang tidak terdapat pada table proposal_distribution_memo
     * @param array $proposalArray
     * @param int $id
     * @param string $type = DistributionMemoStatus::NEED_APPROVAL
     * @return void
     */
    public function update(array $proposalArray, int $id, string $type = DistributionMemoStatus::NEED_APPROVAL): void
    {
        $proposalMemoIds = ProposalDistributionMemo::where('distribution_memo_id', $id)->pluck('proposal_id')->toArray();
        $lumpsumProposalIds = $this->proposalMemoService->getLumpsumProposals();
        $proposalArrayIds = [];
        foreach ($proposalArray as $p) {
            array_push($proposalArrayIds, $p['id_proposal']);
        }

        for($i = 0; $i < (count($proposalMemoIds)); $i++) {
            if(!in_array($proposalMemoIds[$i], $proposalArrayIds)) {
                Proposal::where('id', $proposalMemoIds[$i])->update([
                    'is_assigned_to_memo' => false,
                ]);
                $this->proposalMemoService->removeFromTable($id, $proposalMemoIds[$i]);
            }
        };
        for($i = 0; $i < (count($proposalArray)); $i++){
            if(!in_array($proposalArray[$i]['id_proposal'], $proposalMemoIds)){
                $this->proposalMemoService->createMultiProposal([
                    'distribution_memo_id' => $id,
                    'proposal_id' => $proposalArray[$i]['id_proposal'],
                    'budget_realization' => $proposalArray[$i]['total']
                ]);
                
                if($type != DistributionMemoStatus::NEED_APPROVAL) {
                    if(in_array($proposalArray[$i]['id_proposal'], $lumpsumProposalIds)){
                        Proposal::where('id', $proposalArray[$i]['id_proposal'])->update([
                            'is_assigned_to_memo' => true,
                        ]);
                    }
                    else {
                        $budgetDifference = $this->proposalMemoService->calculateBudgetDifference($proposalArray[$i]['id_proposal']);
                        if($budgetDifference == 0) {
                            Proposal::where('id', $proposalArray[$i]['id_proposal'])->update([
                                'is_assigned_to_memo' => true,
                            ]);
                        }
                    }
                }
            }
        };
    }

    /**
     * hapus data from request and delete unused data
     * 
     * @param int $memoId
     * @return void
     */
    public function delete(int $memoId): void
    {
        $proposalMemoIds = ProposalDistributionMemo::where('distribution_memo_id', $memoId)->pluck('proposal_id')->toArray();
        $lumpsumProposalIds = $this->proposalMemoService->getLumpsumProposals();

        Proposal::where('id', [$proposalMemoIds])->update([
            'is_assigned_to_memo' => false,
        ]);

        ProposalDistributionMemo::where('distribution_memo_id', $memoId)->delete();

        // for($i = 0; $i < (count($proposalMemoIds)); $i++) {
        //     if(!in_array($proposalMemoIds[$i], $proposalArrayIds)) {
        //         Proposal::where('id', $proposalMemoIds[$i])->update([
        //             'is_assigned_to_memo' => false,
        //         ]);
        //         $this->proposalMemoService->removeFromTable($id, $proposalMemoIds[$i]);
        //     }
        // };
        // for($i = 0; $i < (count($proposalArray)); $i++){
        //     if(!in_array($proposalArray[$i]['id_proposal'], $proposalMemoIds)){
        //         $this->proposalMemoService->createMultiProposal([
        //             'distribution_memo_id' => $id,
        //             'proposal_id' => $proposalArray[$i]['id_proposal'],
        //             'budget_realization' => $proposalArray[$i]['total']
        //         ]);
                
        //         if($type != DistributionMemoStatus::NEED_APPROVAL) {
        //             if(in_array($proposalArray[$i]['id_proposal'], $lumpsumProposalIds)){
        //                 Proposal::where('id', $proposalArray[$i]['id_proposal'])->update([
        //                     'is_assigned_to_memo' => true,
        //                 ]);
        //             }
        //             else {
        //                 $budgetDifference = $this->proposalMemoService->calculateBudgetDifference($proposalArray[$i]['id_proposal']);
        //                 if($budgetDifference == 0) {
        //                     Proposal::where('id', $proposalArray[$i]['id_proposal'])->update([
        //                         'is_assigned_to_memo' => true,
        //                     ]);
        //                 }
        //             }
        //         }
        //     }
        // };
    }

    /**
     * Find all proposal assign to spesific memo
     * @param int $proposalId
     * @return array proposal
     */
    public function findAllProposalMemo(int $proposalId): array
    {
        $proposalMemo = $this->proposalMemoService->findAll($proposalId);
        $proposalMemo = $proposalMemo->map(function ($p) {
            return collect($p->toArray())
                ->only(['proposal_id', 'budget_realization'])
                ->all();
        });
        $proposalMemo = $proposalMemo->map(function ($p) {
            $p['id_proposal'] = $p['proposal_id'];
            unset($p['proposal_id']);
            $p['total'] = $p['budget_realization'];
            unset($p['budget_realization']);
            return $p;
        });

        return $proposalMemo->toArray();
    }
}
