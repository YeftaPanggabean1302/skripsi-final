<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\ProposalDistributionMemo;

class ProposalDistributionMemoService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = ['distributionMemo', 'proposal'];

    public function __construct(private readonly ProposalDistributionMemo $proposalMemo)
    {
        parent::__construct($proposalMemo);
    }

    /**
     * Fungsi ini untuk menyimpan data proposal sebanyak yang dipilih
     *
     * @param array $attrProposalDistributionMemo
     * @return void
     */
    public function createMultiProposal(array $attrProposalDistributionMemo): void
    {
        $this->proposalMemo->create($attrProposalDistributionMemo);
    }

    /**
     * Fungsi ini untuk mengambil id proposal yang memiliki tipe assessment lumpsum
     *
     * @return array
     */
    public function getLumpsumProposals(): array
    {
        $lumpsumProposalArray = Proposal::select('id')->whereHas('assessment', function ($query) {
            return $query->where('handover_type', 'Lumpsum');
        })->get()->toArray();

        return $lumpsumProposalArray;
    }

    /**
     * Fungsi ini untuk menghitung selisih budget realisasi dan budget approved
     *
     * @param int $id
     * @return int|float
     */
    public function calculateBudgetDifference(int $id): int|float
    {
        $budgetSum = ProposalDistributionMemo::where('proposal_id', $id)->sum('budget_realization');
        
        $approvedBudget = Proposal::where('id', $id)->value('approved_budget');

        return $budgetSum - $approvedBudget;
    }

    /**
     * Fungsi ini untuk force delete data yang sesuai 
     * 
     * @param int $distribution_memo_id
     * @param int $proposal_id
     * @return void
     */
    public function removeFromTable(int $distribution_memo_id, int $proposal_id): void
    {
        ProposalDistributionMemo::where(
            ['distribution_memo_id' => $distribution_memo_id, 
            'proposal_id' => $proposal_id]
            )->forceDelete();
    }
}
