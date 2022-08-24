<?php

namespace App\Observers\Proposal;

use App\Domain\Proposal\Models\DistributionMemo;
use Illuminate\Support\Facades\Auth;

class DistributionMemoObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param DistributionMemo $distributionMemo
     * @return void
     */
    public function creating(DistributionMemo $distributionMemo): void
    {
        $distributionMemo->created_by = Auth::id();
        $distributionMemo->updated_by = Auth::id();
        $distributionMemo->commitment = 0;
        $distributionMemo->total = 0;
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param DistributionMemo $distributionMemo
     * @return void
     */
    public function updating(DistributionMemo $distributionMemo): void
    {
        $distributionMemo->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param DistributionMemo $distributionMemo
     * @return void
     */
    public function deleting(DistributionMemo $distributionMemo): void
    {
        $distributionMemo->deleted_by = Auth::id();
    }
}
