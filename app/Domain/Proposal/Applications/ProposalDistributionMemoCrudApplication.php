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
     * @return void
     */
    public function create(array $proposalArray, int $id): void
    {         
        $chunk = collect($proposalArray)->chunk(30);
        foreach($chunk as $chunks) {
            $chunks->each(function ($item) use ($id) {
                $this->proposalMemoService->createMultiProposal([
                    'distribution_memo_id' => $id,
                    'proposal_id' => $item['id_proposal'],
                    'budget_realization' => $item['total']
                ]);

                Proposal::where('id', $item['id_proposal'])->update([
                    'is_assigned_to_memo' => true,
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
    public function update(array $proposalArray, int $id,): void
    {
        $proposalMemoIds = ProposalDistributionMemo::where('distribution_memo_id', $id)->pluck('proposal_id')->toArray();
        $selectedProposalMemoIds = [];
        foreach ($proposalArray as $item) {
            array_push($selectedProposalMemoIds, $item['id_proposal']);
        }

        foreach ($proposalMemoIds as $item) {
            if(!in_array($item, $selectedProposalMemoIds)) {
                Proposal::where('id', $item)->update([
                    'is_assigned_to_memo' => false,
                ]);
                $this->proposalMemoService->removeFromTable($id, $item);
            }
        };
       
        foreach ($selectedProposalMemoIds as $item) {
            if(!in_array($item, $selectedProposalMemoIds)) {
                $this->proposalMemoService->createMultiProposal([
                    'distribution_memo_id' => $id,
                    'proposal_id' => $item,
                    'budget_realization' => $proposalArray['total']
                ]);
                Proposal::where('id', $item)->update([
                    'is_assigned_to_memo' => true,
                ]);
            }
        }
    }

    /**
     * Find all proposal assign to spesific memo
     * @param int $id
     * @return void
     */
    public function deleteSelectedProposals(int $id): void
    {
        $proposalMemoIds = ProposalDistributionMemo::where('distribution_memo_id', $id)->pluck('proposal_id')->toArray();

        foreach ($proposalMemoIds as $item) {
            $this->proposalMemoService->removeFromTable($id, $item);
        } 
    }
}
