<?php

namespace App\Observers\Transaction;

use App\Domain\Transaction\Models\Pks;
use Illuminate\Support\Facades\Auth;

class PksObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Pks $pks
     * @return void
     */
    public function creating(Pks $pks): void
    {
        $pks->created_by = Auth::id();
        $pks->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Pks $pks
     * @return void
     */
    public function updating(Pks $pks): void
    {
        $pks->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Pks $pks
     * @return void
     */
    public function deleting(Pks $pks): void
    {
        $pks->deleted_by = Auth::id();
    }
}
