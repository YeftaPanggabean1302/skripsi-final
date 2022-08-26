<?php

namespace App\Observers\Proposal;

use App\Domain\Proposal\Models\ProposalDistributionMemo;
use Illuminate\Support\Facades\Auth;

class ProposalDistributionMemoObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param ProposalDistributionMemo $proposalDistributionMemo
     * @return void
     */
    public function creating(ProposalDistributionMemo $proposalDistributionMemo): void
    {
        $proposalDistributionMemo->created_by = Auth::id();
        $proposalDistributionMemo->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param ProposalDistributionMemo $proposalDistributionMemo
     * @return void
     */
    public function updating(ProposalDistributionMemo $proposalDistributionMemo): void
    {
        $proposalDistributionMemo->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param ProposalDistributionMemo $proposalDistributionMemo
     * @return void
     */
    public function deleting(ProposalDistributionMemo $proposalDistributionMemo): void
    {
        $proposalDistributionMemo->deleted_by = Auth::id();
    }
}
