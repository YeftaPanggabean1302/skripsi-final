<?php

namespace App\Observers\Proposal;

use App\Domain\Proposal\Models\Proposal;
use Illuminate\Support\Facades\Auth;

class ProposalObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Proposal $proposal
     * @return void
     */
    public function creating(Proposal $proposal): void
    {
        $proposal->created_by = Auth::id();
        $proposal->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Proposal $proposal
     * @return void
     */
    public function updating(Proposal $proposal): void
    {
        $proposal->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Proposal $proposal
     * @return void
     */
    public function deleting(Proposal $proposal): void
    {
        $proposal->deleted_by = Auth::id();
    }
}
