<?php

namespace App\Observers\Transaction;

use App\Domain\Transaction\Models\Spm;
use Illuminate\Support\Facades\Auth;

class SpmObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Spm $spm
     * @return void
     */
    public function creating(Spm $spm): void
    {
        $spm->created_by = Auth::id();
        $spm->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Spm $spm
     * @return void
     */
    public function updating(Spm $spm): void
    {
        $spm->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Spm $spm
     * @return void
     */
    public function deleting(Spm $spm): void
    {
        $spm->deleted_by = Auth::id();
    }
}
