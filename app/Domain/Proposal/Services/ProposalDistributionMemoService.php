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
