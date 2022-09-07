<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;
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
        DB::transaction(function () use ($attrProposalDistributionMemo) {
            $this->proposalMemo->fill($attrProposalDistributionMemo);
            $this->proposalMemo->saveOrFail();

            return $this->proposalMemo;
        });
    }
}
