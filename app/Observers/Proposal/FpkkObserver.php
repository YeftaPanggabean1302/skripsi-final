<?php

namespace App\Observers\Proposal;

use App\Domain\Proposal\Models\Fpkk;
use Illuminate\Support\Facades\Auth;

class FpkkObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Fpkk $fpkk
     * @return void
     */
    public function creating(Fpkk $fpkk): void
    {
        $fpkk->created_by = Auth::id();
        $fpkk->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Fpkk $fpkk
     * @return void
     */
    public function updating(Fpkk $fpkk): void
    {
        $fpkk->updated_by = Auth::id();
    }
}
