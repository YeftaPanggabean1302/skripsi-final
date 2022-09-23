<?php

namespace App\Observers\Proposal;

use App\Domain\Proposal\Models\Bast;
use Illuminate\Support\Facades\Auth;

class BastObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Bast $bast
     * @return void
     */
    public function creating(Bast $bast): void
    {
        $bast->created_by = Auth::id();
        $bast->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Bast $bast
     * @return void
     */
    public function updating(Bast $bast): void
    {
        $bast->updated_by = Auth::id();
    }
}
