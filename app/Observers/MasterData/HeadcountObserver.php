<?php

namespace App\Observers\MasterData;

use App\Domain\MasterData\Models\Headcount;
use Illuminate\Support\Facades\Auth;

class HeadcountObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Headcount $headcount
     * @return void
     */
    public function creating(Headcount $headcount): void
    {
        $headcount->created_by = Auth::id();
        $headcount->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Headcount $headcount
     * @return void
     */
    public function updating(Headcount $headcount): void
    {
        $headcount->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Headcount $headcount
     * @return void
     */
    public function deleting(Headcount $headcount): void
    {
        $headcount->deleted_by = Auth::id();
    }
}
