<?php

namespace App\Observers\MasterData;

use App\Domain\MasterData\Models\Sector;
use Illuminate\Support\Facades\Auth;

class SectorObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Sector $sector
     * @return void
     */
    public function creating(Sector $sector): void
    {
        $sector->created_by = Auth::id();
        $sector->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Sector $sector
     * @return void
     */
    public function updating(Sector $sector): void
    {
        $sector->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Sector $sector
     * @return void
     */
    public function deleting(Sector $sector): void
    {
        $sector->deleted_by = Auth::id();
    }
}
