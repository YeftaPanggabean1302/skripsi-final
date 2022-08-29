<?php

namespace App\Observers\Proposal;

use App\Domain\Proposal\Models\Fsa;
use Illuminate\Support\Facades\Auth;

class FsaObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Fsa $fsa
     * @return void
     */
    public function creating(Fsa $fsa): void
    {
        $fsa->created_by = Auth::id();
        $fsa->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Fsa $fsa
     * @return void
     */
    public function updating(Fsa $fsa): void
    {
        $fsa->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Fsa $fsa
     * @return void
     */
    public function deleting(Fsa $fsa): void
    {
        $fsa->deleted_by = Auth::id();
    }
}
